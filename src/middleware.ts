import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
    locales: ['en', 'sw'],
    defaultLocale: 'sw'
});

export const config = {
    matcher: ['/((?!api|_next|.*\\..*).*)']
};
