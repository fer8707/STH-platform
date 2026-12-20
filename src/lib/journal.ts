// URL de la revista (OJS). Se puede cambiar con NEXT_PUBLIC_JOURNAL_URL al hacer el build.
export const JOURNAL_URL = process.env.NEXT_PUBLIC_JOURNAL_URL ?? 'https://revista.sthac.org';
export const JOURNAL_LOGIN_URL = `${JOURNAL_URL}/index.php/index/login`;
