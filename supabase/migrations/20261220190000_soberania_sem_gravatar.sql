create or replace FUNCTION "public"."get_avatar_for_email"("email" "text") RETURNS "text"
    LANGUAGE "plpgsql"
    SET "search_path" TO 'public'
    AS $$
begin
    -- Soberania Digital: no external lookups (Gravatar / e-mail domain favicon).
    -- Sending a hash of the e-mail of someone who signed a political letter to a
    -- third party leaks sensitive data (LGPD art. 11). Avatars are uploaded by hand.
    return null;
end;
$$;
