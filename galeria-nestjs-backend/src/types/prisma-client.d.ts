declare module '@prisma/client' {
  export class PrismaClient {
    [key: string]: any;
    $connect(): Promise<void>;
    $disconnect(): Promise<void>;
  }
  export const Prisma: any;
}

declare module '@prisma/client/runtime' {
  const runtime: any;
  export = runtime;
}
