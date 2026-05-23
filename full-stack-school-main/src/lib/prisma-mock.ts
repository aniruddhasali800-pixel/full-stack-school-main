// Comprehensive Prisma Mock for UI Preview
const mockPrisma: any = new Proxy({}, {
    get: (target, model) => {
        return new Proxy({}, {
            get: (target, method) => {
                return async (...args: any[]) => {
                    // Return dummy data based on common Prisma method patterns
                    const m = String(method);
                    if (m === 'count') return 10;
                    if (m === 'findMany') return [];
                    if (m === 'findUnique' || m === 'findFirst') return null;
                    if (m === 'groupBy') return [];
                    if (m === 'aggregate') return { _count: { id: 10 }, _sum: {}, _avg: {}, _min: {}, _max: {} };
                    if (m === 'create' || m === 'update' || m === 'upsert' || m === 'delete') return { id: 1 };

                    return null;
                };
            }
        });
    }
});

export default mockPrisma;
