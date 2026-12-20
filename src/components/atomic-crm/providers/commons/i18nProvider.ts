import { mergeTranslations } from "ra-core";
import polyglotI18nProvider from "ra-i18n-polyglot";
import englishMessages from "ra-language-english";
import frenchMessages from "ra-language-french";
import { raSupabaseEnglishMessages } from "ra-supabase-language-english";
import { raSupabaseFrenchMessages } from "ra-supabase-language-french";
import { brazilianPortugueseCrmMessages } from "./brazilianPortugueseCrmMessages";
import { brazilianPortugueseRaMessages } from "./brazilianPortugueseRaMessages";
import { englishCrmMessages } from "./englishCrmMessages";
import { frenchCrmMessages } from "./frenchCrmMessages";

const raSupabaseEnglishMessagesOverride = {
  "ra-supabase": {
    auth: {
      password_reset: "Check your emails for a Reset Password message.",
    },
    oauth: {
      authorize: "Authorize Application",
      authorize_details: "This application wants to access your account.",
      access_scope:
        "It will be able to read and modify your data, with the same permissions as your account.",
      approved: "Authorization Approved",
      close_tab: "You can now close this tab.",
      no_request: "No authorization request found",
    },
  },
};

const raSupabaseFrenchMessagesOverride = {
  "ra-supabase": {
    auth: {
      password_reset:
        "Consultez vos emails pour trouver le message de reinitialisation du mot de passe.",
    },
    oauth: {
      authorize: "Autoriser l'application",
      authorize_details: "Cette application souhaite accéder à votre compte.",
      access_scope:
        "Elle pourra lire et modifier vos données, avec les mêmes droits que votre compte.",
      approved: "Autorisation accordée",
      close_tab: "Vous pouvez fermer cet onglet.",
      no_request: "Aucune demande d'autorisation trouvée",
    },
  },
};

const englishCatalog = mergeTranslations(
  englishMessages,
  raSupabaseEnglishMessages,
  raSupabaseEnglishMessagesOverride,
  englishCrmMessages,
);

const frenchCatalog = mergeTranslations(
  englishCatalog,
  frenchMessages,
  raSupabaseFrenchMessages,
  raSupabaseFrenchMessagesOverride,
  frenchCrmMessages,
);

const brazilianPortugueseCatalog = mergeTranslations(
  englishCatalog,
  brazilianPortugueseRaMessages,
  brazilianPortugueseCrmMessages,
);

export type CrmLocale = "pt-BR" | "en" | "fr";

/**
 * pt-BR is the default. French or English are only picked when the browser's
 * preferred language is French, or English with no Portuguese preference at all.
 */
export const getInitialLocale = (): CrmLocale => {
  if (typeof navigator === "undefined") {
    return "pt-BR";
  }

  const browserLocales = (
    navigator.languages?.length ? navigator.languages : [navigator.language]
  )
    .filter(Boolean)
    .map((locale) => locale.toLowerCase());
  const preferredLocale = browserLocales[0] ?? "";

  if (preferredLocale.startsWith("fr")) {
    return "fr";
  }
  if (
    preferredLocale.startsWith("en") &&
    !browserLocales.some((locale) => locale.startsWith("pt"))
  ) {
    return "en";
  }

  return "pt-BR";
};

export const i18nProvider = polyglotI18nProvider(
  (locale) => {
    if (locale === "pt-BR") {
      return brazilianPortugueseCatalog;
    }
    if (locale === "fr") {
      return frenchCatalog;
    }
    return englishCatalog;
  },
  getInitialLocale(),
  [
    { locale: "pt-BR", name: "Português (Brasil)" },
    { locale: "en", name: "English" },
    { locale: "fr", name: "Français" },
  ],
  { allowMissing: true },
);

export const testI18nProvider = polyglotI18nProvider(
  () => englishCatalog,
  "en",
  [{ locale: "en", name: "English" }],
  { allowMissing: true },
);
