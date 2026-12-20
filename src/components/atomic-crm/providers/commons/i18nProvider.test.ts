import englishMessages from "ra-language-english";
import { raSupabaseEnglishMessages } from "ra-supabase-language-english";
import { afterEach, describe, expect, it, vi } from "vitest";
import { brazilianPortugueseCrmMessages } from "./brazilianPortugueseCrmMessages";
import { brazilianPortugueseRaMessages } from "./brazilianPortugueseRaMessages";
import { englishCrmMessages } from "./englishCrmMessages";
import { getInitialLocale, i18nProvider } from "./i18nProvider";

const flattenMessages = (
  messages: Record<string, unknown>,
  prefix = "",
): Record<string, string> =>
  Object.entries(messages).reduce<Record<string, string>>(
    (acc, [key, value]) =>
      typeof value === "string"
        ? { ...acc, [`${prefix}${key}`]: value }
        : {
            ...acc,
            ...flattenMessages(
              value as Record<string, unknown>,
              `${prefix}${key}.`,
            ),
          },
    {},
  );

const placeholders = (message: string) =>
  (message.match(/%\{[^}]+\}/g) ?? []).sort();

const pluralForms = (message: string) => message.split("||||").length;

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("i18nProvider", () => {
  it("registers pt-BR, en and fr locales", () => {
    expect(i18nProvider.getLocales?.()).toEqual([
      { locale: "pt-BR", name: "Português (Brasil)" },
      { locale: "en", name: "English" },
      { locale: "fr", name: "Français" },
    ]);
  });

  it("translates the language key in french", async () => {
    await i18nProvider.changeLocale("fr");

    expect(i18nProvider.translate("crm.language")).toBe("Langue");
  });

  it("falls back to english for unknown locales", async () => {
    await i18nProvider.changeLocale("es");

    expect(i18nProvider.translate("crm.language")).toBe("Language");
  });

  it("uses customized password reset overrides for en and fr", async () => {
    await i18nProvider.changeLocale("en");
    expect(i18nProvider.translate("ra-supabase.auth.password_reset")).toBe(
      "Check your emails for a Reset Password message.",
    );

    await i18nProvider.changeLocale("fr");
    expect(i18nProvider.translate("ra-supabase.auth.password_reset")).toBe(
      "Consultez vos emails pour trouver le message de reinitialisation du mot de passe.",
    );
  });

  it("translates recently added fr crm keys", async () => {
    await i18nProvider.changeLocale("fr");

    expect(i18nProvider.translate("resources.deals.empty.title")).toBe(
      "Aucune affaire trouvée",
    );
  });

  it("uses browser french locale when available", () => {
    vi.stubGlobal("navigator", {
      language: "fr-FR",
      languages: ["fr-FR", "en-US"],
    });

    expect(getInitialLocale()).toBe("fr");
  });

  it("defaults to pt-BR when browser locale is unsupported", () => {
    vi.stubGlobal("navigator", {
      language: "es-ES",
      languages: ["es-ES", "de-DE"],
    });

    expect(getInitialLocale()).toBe("pt-BR");
  });

  it("uses pt-BR for portuguese browsers", () => {
    vi.stubGlobal("navigator", {
      language: "pt-BR",
      languages: ["pt-BR", "en-US"],
    });

    expect(getInitialLocale()).toBe("pt-BR");
  });

  it("uses english only for english browsers without a portuguese preference", () => {
    vi.stubGlobal("navigator", {
      language: "en-US",
      languages: ["en-US", "en"],
    });
    expect(getInitialLocale()).toBe("en");

    vi.stubGlobal("navigator", {
      language: "en-US",
      languages: ["en-US", "pt-BR"],
    });
    expect(getInitialLocale()).toBe("pt-BR");
  });

  it("translates crm, react-admin and ra-supabase keys in pt-BR", async () => {
    await i18nProvider.changeLocale("pt-BR");

    expect(i18nProvider.translate("crm.language")).toBe("Idioma");
    expect(i18nProvider.translate("resources.deals.empty.title")).toBe(
      "Nenhuma negociação encontrada",
    );
    expect(i18nProvider.translate("ra.action.save")).toBe("Salvar");
    expect(i18nProvider.translate("ra-supabase.auth.password_reset")).toBe(
      "Verifique seus e-mails: enviamos uma mensagem para redefinir sua senha.",
    );
    expect(
      i18nProvider.translate("resources.companies.nb_contacts", {
        smart_count: 2,
      }),
    ).toBe("2 contatos");
  });

  it("has a pt-BR translation for every english key with the same placeholders", () => {
    const english = flattenMessages({
      ...englishMessages,
      ...raSupabaseEnglishMessages,
      ...englishCrmMessages,
    });
    const portuguese = flattenMessages({
      ...brazilianPortugueseRaMessages,
      ...brazilianPortugueseCrmMessages,
    });

    const missing = Object.keys(english).filter((key) => !(key in portuguese));
    expect(missing).toEqual([]);

    const mismatched = Object.keys(english).filter(
      (key) =>
        placeholders(english[key]).join() !==
          placeholders(portuguese[key]).join() ||
        pluralForms(english[key]) !== pluralForms(portuguese[key]),
    );
    expect(mismatched).toEqual([]);
  });
});
