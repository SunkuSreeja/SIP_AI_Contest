import { z } from "zod/v4";
export declare const portfolioTable: import("drizzle-orm/pg-core").PgTableWithColumns<{
    name: "portfolio";
    schema: undefined;
    columns: {
        id: import("drizzle-orm/pg-core").PgColumn<{
            name: "id";
            tableName: "portfolio";
            dataType: "number";
            columnType: "PgSerial";
            data: number;
            driverParam: number;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: true;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        totalInvested: import("drizzle-orm/pg-core").PgColumn<{
            name: "total_invested";
            tableName: "portfolio";
            dataType: "number";
            columnType: "PgReal";
            data: number;
            driverParam: string | number;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        holdings: import("drizzle-orm/pg-core").PgColumn<{
            name: "holdings";
            tableName: "portfolio";
            dataType: "json";
            columnType: "PgJsonb";
            data: {
                symbol: string;
                name: string;
                allocation: number;
                currentValue: number;
                gainLoss: number;
            }[];
            driverParam: unknown;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {
            $type: {
                symbol: string;
                name: string;
                allocation: number;
                currentValue: number;
                gainLoss: number;
            }[];
        }>;
        investorIQ: import("drizzle-orm/pg-core").PgColumn<{
            name: "investor_iq";
            tableName: "portfolio";
            dataType: "number";
            columnType: "PgInteger";
            data: number;
            driverParam: string | number;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        disciplineScore: import("drizzle-orm/pg-core").PgColumn<{
            name: "discipline_score";
            tableName: "portfolio";
            dataType: "number";
            columnType: "PgInteger";
            data: number;
            driverParam: string | number;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        riskBalance: import("drizzle-orm/pg-core").PgColumn<{
            name: "risk_balance";
            tableName: "portfolio";
            dataType: "number";
            columnType: "PgInteger";
            data: number;
            driverParam: string | number;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        emotionalStability: import("drizzle-orm/pg-core").PgColumn<{
            name: "emotional_stability";
            tableName: "portfolio";
            dataType: "number";
            columnType: "PgInteger";
            data: number;
            driverParam: string | number;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        overallRank: import("drizzle-orm/pg-core").PgColumn<{
            name: "overall_rank";
            tableName: "portfolio";
            dataType: "string";
            columnType: "PgText";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
        badges: import("drizzle-orm/pg-core").PgColumn<{
            name: "badges";
            tableName: "portfolio";
            dataType: "json";
            columnType: "PgJsonb";
            data: string[];
            driverParam: unknown;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {
            $type: string[];
        }>;
        updatedAt: import("drizzle-orm/pg-core").PgColumn<{
            name: "updated_at";
            tableName: "portfolio";
            dataType: "date";
            columnType: "PgTimestamp";
            data: Date;
            driverParam: string;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}, {}>;
    };
    dialect: "pg";
}>;
export declare const insertPortfolioSchema: z.ZodObject<{
    totalInvested: z.ZodOptional<z.ZodNumber>;
    holdings: z.ZodType<{
        symbol: string;
        name: string;
        allocation: number;
        currentValue: number;
        gainLoss: number;
    }[], {
        symbol: string;
        name: string;
        allocation: number;
        currentValue: number;
        gainLoss: number;
    }[], z.core.$ZodTypeInternals<{
        symbol: string;
        name: string;
        allocation: number;
        currentValue: number;
        gainLoss: number;
    }[], {
        symbol: string;
        name: string;
        allocation: number;
        currentValue: number;
        gainLoss: number;
    }[]>>;
    investorIQ: z.ZodOptional<z.ZodInt>;
    disciplineScore: z.ZodOptional<z.ZodInt>;
    riskBalance: z.ZodOptional<z.ZodInt>;
    emotionalStability: z.ZodOptional<z.ZodInt>;
    overallRank: z.ZodOptional<z.ZodString>;
    badges: z.ZodType<string[], string[], z.core.$ZodTypeInternals<string[], string[]>>;
}, {
    out: {};
    in: {};
}>;
export type Portfolio = typeof portfolioTable.$inferSelect;
export type InsertPortfolio = z.infer<typeof insertPortfolioSchema>;
//# sourceMappingURL=portfolio.d.ts.map