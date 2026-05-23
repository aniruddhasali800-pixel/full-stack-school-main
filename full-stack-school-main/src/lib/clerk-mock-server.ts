export const currentUser = async () => ({
    id: "user_2pXG0SJRn0M6J6K1",
    publicMetadata: { role: "admin" },
    firstName: "Jane",
    lastName: "Doe",
    username: "janedoe",
});

export const auth = () => ({
    userId: "user_2pXG0SJRn0M6J6K1",
    sessionClaims: {
        metadata: { role: "admin" },
        sub: "user_2pXG0SJRn0M6J6K1"
    },
});

export const clerkMiddleware = (handler: any) => {
    return (req: any, ev: any) => {
        return handler(auth, req, ev);
    };
};

export const createRouteMatcher = (routes: string[]) => {
    return (req: any) => {
        // Basic matcher: check if any of the routes match the URL
        return routes.some(route => {
            const pattern = route.replace('(.*)', '.*');
            const regex = new RegExp(`^${pattern}$`);
            return regex.test(req.nextUrl.pathname);
        });
    };
};
