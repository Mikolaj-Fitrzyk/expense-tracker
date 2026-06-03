
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model UserAccount
 * 
 */
export type UserAccount = $Result.DefaultSelection<Prisma.$UserAccountPayload>
/**
 * Model TransactionGroup
 * 
 */
export type TransactionGroup = $Result.DefaultSelection<Prisma.$TransactionGroupPayload>
/**
 * Model TransactionCategory
 * 
 */
export type TransactionCategory = $Result.DefaultSelection<Prisma.$TransactionCategoryPayload>
/**
 * Model ImportTemplate
 * 
 */
export type ImportTemplate = $Result.DefaultSelection<Prisma.$ImportTemplatePayload>
/**
 * Model TransactionMatch
 * 
 */
export type TransactionMatch = $Result.DefaultSelection<Prisma.$TransactionMatchPayload>
/**
 * Model Transaction
 * 
 */
export type Transaction = $Result.DefaultSelection<Prisma.$TransactionPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more UserAccounts
 * const userAccounts = await prisma.userAccount.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more UserAccounts
   * const userAccounts = await prisma.userAccount.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.userAccount`: Exposes CRUD operations for the **UserAccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UserAccounts
    * const userAccounts = await prisma.userAccount.findMany()
    * ```
    */
  get userAccount(): Prisma.UserAccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transactionGroup`: Exposes CRUD operations for the **TransactionGroup** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TransactionGroups
    * const transactionGroups = await prisma.transactionGroup.findMany()
    * ```
    */
  get transactionGroup(): Prisma.TransactionGroupDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transactionCategory`: Exposes CRUD operations for the **TransactionCategory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TransactionCategories
    * const transactionCategories = await prisma.transactionCategory.findMany()
    * ```
    */
  get transactionCategory(): Prisma.TransactionCategoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.importTemplate`: Exposes CRUD operations for the **ImportTemplate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ImportTemplates
    * const importTemplates = await prisma.importTemplate.findMany()
    * ```
    */
  get importTemplate(): Prisma.ImportTemplateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transactionMatch`: Exposes CRUD operations for the **TransactionMatch** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TransactionMatches
    * const transactionMatches = await prisma.transactionMatch.findMany()
    * ```
    */
  get transactionMatch(): Prisma.TransactionMatchDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transaction`: Exposes CRUD operations for the **Transaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Transactions
    * const transactions = await prisma.transaction.findMany()
    * ```
    */
  get transaction(): Prisma.TransactionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.10.1
   * Query Engine version: 9b628578b3b7cae625e8c927178f15a170e74a9c
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    UserAccount: 'UserAccount',
    TransactionGroup: 'TransactionGroup',
    TransactionCategory: 'TransactionCategory',
    ImportTemplate: 'ImportTemplate',
    TransactionMatch: 'TransactionMatch',
    Transaction: 'Transaction'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "userAccount" | "transactionGroup" | "transactionCategory" | "importTemplate" | "transactionMatch" | "transaction"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      UserAccount: {
        payload: Prisma.$UserAccountPayload<ExtArgs>
        fields: Prisma.UserAccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserAccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserAccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload>
          }
          findFirst: {
            args: Prisma.UserAccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserAccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload>
          }
          findMany: {
            args: Prisma.UserAccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload>[]
          }
          create: {
            args: Prisma.UserAccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload>
          }
          createMany: {
            args: Prisma.UserAccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserAccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload>[]
          }
          delete: {
            args: Prisma.UserAccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload>
          }
          update: {
            args: Prisma.UserAccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload>
          }
          deleteMany: {
            args: Prisma.UserAccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserAccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserAccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload>[]
          }
          upsert: {
            args: Prisma.UserAccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserAccountPayload>
          }
          aggregate: {
            args: Prisma.UserAccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUserAccount>
          }
          groupBy: {
            args: Prisma.UserAccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserAccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserAccountCountArgs<ExtArgs>
            result: $Utils.Optional<UserAccountCountAggregateOutputType> | number
          }
        }
      }
      TransactionGroup: {
        payload: Prisma.$TransactionGroupPayload<ExtArgs>
        fields: Prisma.TransactionGroupFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransactionGroupFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransactionGroupFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload>
          }
          findFirst: {
            args: Prisma.TransactionGroupFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransactionGroupFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload>
          }
          findMany: {
            args: Prisma.TransactionGroupFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload>[]
          }
          create: {
            args: Prisma.TransactionGroupCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload>
          }
          createMany: {
            args: Prisma.TransactionGroupCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TransactionGroupCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload>[]
          }
          delete: {
            args: Prisma.TransactionGroupDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload>
          }
          update: {
            args: Prisma.TransactionGroupUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload>
          }
          deleteMany: {
            args: Prisma.TransactionGroupDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransactionGroupUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TransactionGroupUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload>[]
          }
          upsert: {
            args: Prisma.TransactionGroupUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionGroupPayload>
          }
          aggregate: {
            args: Prisma.TransactionGroupAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransactionGroup>
          }
          groupBy: {
            args: Prisma.TransactionGroupGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransactionGroupGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransactionGroupCountArgs<ExtArgs>
            result: $Utils.Optional<TransactionGroupCountAggregateOutputType> | number
          }
        }
      }
      TransactionCategory: {
        payload: Prisma.$TransactionCategoryPayload<ExtArgs>
        fields: Prisma.TransactionCategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransactionCategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransactionCategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload>
          }
          findFirst: {
            args: Prisma.TransactionCategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransactionCategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload>
          }
          findMany: {
            args: Prisma.TransactionCategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload>[]
          }
          create: {
            args: Prisma.TransactionCategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload>
          }
          createMany: {
            args: Prisma.TransactionCategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TransactionCategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload>[]
          }
          delete: {
            args: Prisma.TransactionCategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload>
          }
          update: {
            args: Prisma.TransactionCategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload>
          }
          deleteMany: {
            args: Prisma.TransactionCategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransactionCategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TransactionCategoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload>[]
          }
          upsert: {
            args: Prisma.TransactionCategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionCategoryPayload>
          }
          aggregate: {
            args: Prisma.TransactionCategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransactionCategory>
          }
          groupBy: {
            args: Prisma.TransactionCategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransactionCategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransactionCategoryCountArgs<ExtArgs>
            result: $Utils.Optional<TransactionCategoryCountAggregateOutputType> | number
          }
        }
      }
      ImportTemplate: {
        payload: Prisma.$ImportTemplatePayload<ExtArgs>
        fields: Prisma.ImportTemplateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ImportTemplateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ImportTemplateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload>
          }
          findFirst: {
            args: Prisma.ImportTemplateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ImportTemplateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload>
          }
          findMany: {
            args: Prisma.ImportTemplateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload>[]
          }
          create: {
            args: Prisma.ImportTemplateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload>
          }
          createMany: {
            args: Prisma.ImportTemplateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ImportTemplateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload>[]
          }
          delete: {
            args: Prisma.ImportTemplateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload>
          }
          update: {
            args: Prisma.ImportTemplateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload>
          }
          deleteMany: {
            args: Prisma.ImportTemplateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ImportTemplateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ImportTemplateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload>[]
          }
          upsert: {
            args: Prisma.ImportTemplateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ImportTemplatePayload>
          }
          aggregate: {
            args: Prisma.ImportTemplateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateImportTemplate>
          }
          groupBy: {
            args: Prisma.ImportTemplateGroupByArgs<ExtArgs>
            result: $Utils.Optional<ImportTemplateGroupByOutputType>[]
          }
          count: {
            args: Prisma.ImportTemplateCountArgs<ExtArgs>
            result: $Utils.Optional<ImportTemplateCountAggregateOutputType> | number
          }
        }
      }
      TransactionMatch: {
        payload: Prisma.$TransactionMatchPayload<ExtArgs>
        fields: Prisma.TransactionMatchFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransactionMatchFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransactionMatchFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload>
          }
          findFirst: {
            args: Prisma.TransactionMatchFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransactionMatchFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload>
          }
          findMany: {
            args: Prisma.TransactionMatchFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload>[]
          }
          create: {
            args: Prisma.TransactionMatchCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload>
          }
          createMany: {
            args: Prisma.TransactionMatchCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TransactionMatchCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload>[]
          }
          delete: {
            args: Prisma.TransactionMatchDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload>
          }
          update: {
            args: Prisma.TransactionMatchUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload>
          }
          deleteMany: {
            args: Prisma.TransactionMatchDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransactionMatchUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TransactionMatchUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload>[]
          }
          upsert: {
            args: Prisma.TransactionMatchUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionMatchPayload>
          }
          aggregate: {
            args: Prisma.TransactionMatchAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransactionMatch>
          }
          groupBy: {
            args: Prisma.TransactionMatchGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransactionMatchGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransactionMatchCountArgs<ExtArgs>
            result: $Utils.Optional<TransactionMatchCountAggregateOutputType> | number
          }
        }
      }
      Transaction: {
        payload: Prisma.$TransactionPayload<ExtArgs>
        fields: Prisma.TransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          findFirst: {
            args: Prisma.TransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          findMany: {
            args: Prisma.TransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          create: {
            args: Prisma.TransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          createMany: {
            args: Prisma.TransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          delete: {
            args: Prisma.TransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          update: {
            args: Prisma.TransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          deleteMany: {
            args: Prisma.TransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          upsert: {
            args: Prisma.TransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          aggregate: {
            args: Prisma.TransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransaction>
          }
          groupBy: {
            args: Prisma.TransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransactionCountArgs<ExtArgs>
            result: $Utils.Optional<TransactionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    userAccount?: UserAccountOmit
    transactionGroup?: TransactionGroupOmit
    transactionCategory?: TransactionCategoryOmit
    importTemplate?: ImportTemplateOmit
    transactionMatch?: TransactionMatchOmit
    transaction?: TransactionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserAccountCountOutputType
   */

  export type UserAccountCountOutputType = {
    transactionGroups: number
    transactionCategories: number
    importTemplates: number
    transactionMatches: number
    transactions: number
  }

  export type UserAccountCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactionGroups?: boolean | UserAccountCountOutputTypeCountTransactionGroupsArgs
    transactionCategories?: boolean | UserAccountCountOutputTypeCountTransactionCategoriesArgs
    importTemplates?: boolean | UserAccountCountOutputTypeCountImportTemplatesArgs
    transactionMatches?: boolean | UserAccountCountOutputTypeCountTransactionMatchesArgs
    transactions?: boolean | UserAccountCountOutputTypeCountTransactionsArgs
  }

  // Custom InputTypes
  /**
   * UserAccountCountOutputType without action
   */
  export type UserAccountCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccountCountOutputType
     */
    select?: UserAccountCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserAccountCountOutputType without action
   */
  export type UserAccountCountOutputTypeCountTransactionGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionGroupWhereInput
  }

  /**
   * UserAccountCountOutputType without action
   */
  export type UserAccountCountOutputTypeCountTransactionCategoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionCategoryWhereInput
  }

  /**
   * UserAccountCountOutputType without action
   */
  export type UserAccountCountOutputTypeCountImportTemplatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ImportTemplateWhereInput
  }

  /**
   * UserAccountCountOutputType without action
   */
  export type UserAccountCountOutputTypeCountTransactionMatchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionMatchWhereInput
  }

  /**
   * UserAccountCountOutputType without action
   */
  export type UserAccountCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
  }


  /**
   * Count Type TransactionGroupCountOutputType
   */

  export type TransactionGroupCountOutputType = {
    categories: number
  }

  export type TransactionGroupCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    categories?: boolean | TransactionGroupCountOutputTypeCountCategoriesArgs
  }

  // Custom InputTypes
  /**
   * TransactionGroupCountOutputType without action
   */
  export type TransactionGroupCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroupCountOutputType
     */
    select?: TransactionGroupCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TransactionGroupCountOutputType without action
   */
  export type TransactionGroupCountOutputTypeCountCategoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionCategoryWhereInput
  }


  /**
   * Count Type TransactionCategoryCountOutputType
   */

  export type TransactionCategoryCountOutputType = {
    matches: number
  }

  export type TransactionCategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    matches?: boolean | TransactionCategoryCountOutputTypeCountMatchesArgs
  }

  // Custom InputTypes
  /**
   * TransactionCategoryCountOutputType without action
   */
  export type TransactionCategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategoryCountOutputType
     */
    select?: TransactionCategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TransactionCategoryCountOutputType without action
   */
  export type TransactionCategoryCountOutputTypeCountMatchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionMatchWhereInput
  }


  /**
   * Count Type ImportTemplateCountOutputType
   */

  export type ImportTemplateCountOutputType = {
    transactions: number
  }

  export type ImportTemplateCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactions?: boolean | ImportTemplateCountOutputTypeCountTransactionsArgs
  }

  // Custom InputTypes
  /**
   * ImportTemplateCountOutputType without action
   */
  export type ImportTemplateCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplateCountOutputType
     */
    select?: ImportTemplateCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ImportTemplateCountOutputType without action
   */
  export type ImportTemplateCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
  }


  /**
   * Count Type TransactionMatchCountOutputType
   */

  export type TransactionMatchCountOutputType = {
    transactions: number
  }

  export type TransactionMatchCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactions?: boolean | TransactionMatchCountOutputTypeCountTransactionsArgs
  }

  // Custom InputTypes
  /**
   * TransactionMatchCountOutputType without action
   */
  export type TransactionMatchCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatchCountOutputType
     */
    select?: TransactionMatchCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TransactionMatchCountOutputType without action
   */
  export type TransactionMatchCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model UserAccount
   */

  export type AggregateUserAccount = {
    _count: UserAccountCountAggregateOutputType | null
    _avg: UserAccountAvgAggregateOutputType | null
    _sum: UserAccountSumAggregateOutputType | null
    _min: UserAccountMinAggregateOutputType | null
    _max: UserAccountMaxAggregateOutputType | null
  }

  export type UserAccountAvgAggregateOutputType = {
    id: number | null
  }

  export type UserAccountSumAggregateOutputType = {
    id: number | null
  }

  export type UserAccountMinAggregateOutputType = {
    id: number | null
    firstName: string | null
    lastName: string | null
    email: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserAccountMaxAggregateOutputType = {
    id: number | null
    firstName: string | null
    lastName: string | null
    email: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserAccountCountAggregateOutputType = {
    id: number
    firstName: number
    lastName: number
    email: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAccountAvgAggregateInputType = {
    id?: true
  }

  export type UserAccountSumAggregateInputType = {
    id?: true
  }

  export type UserAccountMinAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    email?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserAccountMaxAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    email?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserAccountCountAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    email?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserAccount to aggregate.
     */
    where?: UserAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserAccounts to fetch.
     */
    orderBy?: UserAccountOrderByWithRelationInput | UserAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UserAccounts
    **/
    _count?: true | UserAccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAccountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserAccountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserAccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserAccountMaxAggregateInputType
  }

  export type GetUserAccountAggregateType<T extends UserAccountAggregateArgs> = {
        [P in keyof T & keyof AggregateUserAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUserAccount[P]>
      : GetScalarType<T[P], AggregateUserAccount[P]>
  }




  export type UserAccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserAccountWhereInput
    orderBy?: UserAccountOrderByWithAggregationInput | UserAccountOrderByWithAggregationInput[]
    by: UserAccountScalarFieldEnum[] | UserAccountScalarFieldEnum
    having?: UserAccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserAccountCountAggregateInputType | true
    _avg?: UserAccountAvgAggregateInputType
    _sum?: UserAccountSumAggregateInputType
    _min?: UserAccountMinAggregateInputType
    _max?: UserAccountMaxAggregateInputType
  }

  export type UserAccountGroupByOutputType = {
    id: number
    firstName: string
    lastName: string
    email: string
    createdAt: Date
    updatedAt: Date
    _count: UserAccountCountAggregateOutputType | null
    _avg: UserAccountAvgAggregateOutputType | null
    _sum: UserAccountSumAggregateOutputType | null
    _min: UserAccountMinAggregateOutputType | null
    _max: UserAccountMaxAggregateOutputType | null
  }

  type GetUserAccountGroupByPayload<T extends UserAccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserAccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserAccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserAccountGroupByOutputType[P]>
            : GetScalarType<T[P], UserAccountGroupByOutputType[P]>
        }
      >
    >


  export type UserAccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    transactionGroups?: boolean | UserAccount$transactionGroupsArgs<ExtArgs>
    transactionCategories?: boolean | UserAccount$transactionCategoriesArgs<ExtArgs>
    importTemplates?: boolean | UserAccount$importTemplatesArgs<ExtArgs>
    transactionMatches?: boolean | UserAccount$transactionMatchesArgs<ExtArgs>
    transactions?: boolean | UserAccount$transactionsArgs<ExtArgs>
    _count?: boolean | UserAccountCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userAccount"]>

  export type UserAccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["userAccount"]>

  export type UserAccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["userAccount"]>

  export type UserAccountSelectScalar = {
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserAccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "firstName" | "lastName" | "email" | "createdAt" | "updatedAt", ExtArgs["result"]["userAccount"]>
  export type UserAccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactionGroups?: boolean | UserAccount$transactionGroupsArgs<ExtArgs>
    transactionCategories?: boolean | UserAccount$transactionCategoriesArgs<ExtArgs>
    importTemplates?: boolean | UserAccount$importTemplatesArgs<ExtArgs>
    transactionMatches?: boolean | UserAccount$transactionMatchesArgs<ExtArgs>
    transactions?: boolean | UserAccount$transactionsArgs<ExtArgs>
    _count?: boolean | UserAccountCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserAccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserAccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserAccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UserAccount"
    objects: {
      transactionGroups: Prisma.$TransactionGroupPayload<ExtArgs>[]
      transactionCategories: Prisma.$TransactionCategoryPayload<ExtArgs>[]
      importTemplates: Prisma.$ImportTemplatePayload<ExtArgs>[]
      transactionMatches: Prisma.$TransactionMatchPayload<ExtArgs>[]
      transactions: Prisma.$TransactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      firstName: string
      lastName: string
      email: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["userAccount"]>
    composites: {}
  }

  type UserAccountGetPayload<S extends boolean | null | undefined | UserAccountDefaultArgs> = $Result.GetResult<Prisma.$UserAccountPayload, S>

  type UserAccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserAccountCountAggregateInputType | true
    }

  export interface UserAccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UserAccount'], meta: { name: 'UserAccount' } }
    /**
     * Find zero or one UserAccount that matches the filter.
     * @param {UserAccountFindUniqueArgs} args - Arguments to find a UserAccount
     * @example
     * // Get one UserAccount
     * const userAccount = await prisma.userAccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserAccountFindUniqueArgs>(args: SelectSubset<T, UserAccountFindUniqueArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UserAccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserAccountFindUniqueOrThrowArgs} args - Arguments to find a UserAccount
     * @example
     * // Get one UserAccount
     * const userAccount = await prisma.userAccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserAccountFindUniqueOrThrowArgs>(args: SelectSubset<T, UserAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserAccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAccountFindFirstArgs} args - Arguments to find a UserAccount
     * @example
     * // Get one UserAccount
     * const userAccount = await prisma.userAccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserAccountFindFirstArgs>(args?: SelectSubset<T, UserAccountFindFirstArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserAccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAccountFindFirstOrThrowArgs} args - Arguments to find a UserAccount
     * @example
     * // Get one UserAccount
     * const userAccount = await prisma.userAccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserAccountFindFirstOrThrowArgs>(args?: SelectSubset<T, UserAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UserAccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UserAccounts
     * const userAccounts = await prisma.userAccount.findMany()
     * 
     * // Get first 10 UserAccounts
     * const userAccounts = await prisma.userAccount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userAccountWithIdOnly = await prisma.userAccount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserAccountFindManyArgs>(args?: SelectSubset<T, UserAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UserAccount.
     * @param {UserAccountCreateArgs} args - Arguments to create a UserAccount.
     * @example
     * // Create one UserAccount
     * const UserAccount = await prisma.userAccount.create({
     *   data: {
     *     // ... data to create a UserAccount
     *   }
     * })
     * 
     */
    create<T extends UserAccountCreateArgs>(args: SelectSubset<T, UserAccountCreateArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UserAccounts.
     * @param {UserAccountCreateManyArgs} args - Arguments to create many UserAccounts.
     * @example
     * // Create many UserAccounts
     * const userAccount = await prisma.userAccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserAccountCreateManyArgs>(args?: SelectSubset<T, UserAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UserAccounts and returns the data saved in the database.
     * @param {UserAccountCreateManyAndReturnArgs} args - Arguments to create many UserAccounts.
     * @example
     * // Create many UserAccounts
     * const userAccount = await prisma.userAccount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UserAccounts and only return the `id`
     * const userAccountWithIdOnly = await prisma.userAccount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserAccountCreateManyAndReturnArgs>(args?: SelectSubset<T, UserAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UserAccount.
     * @param {UserAccountDeleteArgs} args - Arguments to delete one UserAccount.
     * @example
     * // Delete one UserAccount
     * const UserAccount = await prisma.userAccount.delete({
     *   where: {
     *     // ... filter to delete one UserAccount
     *   }
     * })
     * 
     */
    delete<T extends UserAccountDeleteArgs>(args: SelectSubset<T, UserAccountDeleteArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UserAccount.
     * @param {UserAccountUpdateArgs} args - Arguments to update one UserAccount.
     * @example
     * // Update one UserAccount
     * const userAccount = await prisma.userAccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserAccountUpdateArgs>(args: SelectSubset<T, UserAccountUpdateArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UserAccounts.
     * @param {UserAccountDeleteManyArgs} args - Arguments to filter UserAccounts to delete.
     * @example
     * // Delete a few UserAccounts
     * const { count } = await prisma.userAccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserAccountDeleteManyArgs>(args?: SelectSubset<T, UserAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UserAccounts
     * const userAccount = await prisma.userAccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserAccountUpdateManyArgs>(args: SelectSubset<T, UserAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserAccounts and returns the data updated in the database.
     * @param {UserAccountUpdateManyAndReturnArgs} args - Arguments to update many UserAccounts.
     * @example
     * // Update many UserAccounts
     * const userAccount = await prisma.userAccount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UserAccounts and only return the `id`
     * const userAccountWithIdOnly = await prisma.userAccount.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserAccountUpdateManyAndReturnArgs>(args: SelectSubset<T, UserAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UserAccount.
     * @param {UserAccountUpsertArgs} args - Arguments to update or create a UserAccount.
     * @example
     * // Update or create a UserAccount
     * const userAccount = await prisma.userAccount.upsert({
     *   create: {
     *     // ... data to create a UserAccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UserAccount we want to update
     *   }
     * })
     */
    upsert<T extends UserAccountUpsertArgs>(args: SelectSubset<T, UserAccountUpsertArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UserAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAccountCountArgs} args - Arguments to filter UserAccounts to count.
     * @example
     * // Count the number of UserAccounts
     * const count = await prisma.userAccount.count({
     *   where: {
     *     // ... the filter for the UserAccounts we want to count
     *   }
     * })
    **/
    count<T extends UserAccountCountArgs>(
      args?: Subset<T, UserAccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserAccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UserAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAccountAggregateArgs>(args: Subset<T, UserAccountAggregateArgs>): Prisma.PrismaPromise<GetUserAccountAggregateType<T>>

    /**
     * Group by UserAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserAccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserAccountGroupByArgs['orderBy'] }
        : { orderBy?: UserAccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UserAccount model
   */
  readonly fields: UserAccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UserAccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserAccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transactionGroups<T extends UserAccount$transactionGroupsArgs<ExtArgs> = {}>(args?: Subset<T, UserAccount$transactionGroupsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    transactionCategories<T extends UserAccount$transactionCategoriesArgs<ExtArgs> = {}>(args?: Subset<T, UserAccount$transactionCategoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    importTemplates<T extends UserAccount$importTemplatesArgs<ExtArgs> = {}>(args?: Subset<T, UserAccount$importTemplatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    transactionMatches<T extends UserAccount$transactionMatchesArgs<ExtArgs> = {}>(args?: Subset<T, UserAccount$transactionMatchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    transactions<T extends UserAccount$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, UserAccount$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the UserAccount model
   */
  interface UserAccountFieldRefs {
    readonly id: FieldRef<"UserAccount", 'Int'>
    readonly firstName: FieldRef<"UserAccount", 'String'>
    readonly lastName: FieldRef<"UserAccount", 'String'>
    readonly email: FieldRef<"UserAccount", 'String'>
    readonly createdAt: FieldRef<"UserAccount", 'DateTime'>
    readonly updatedAt: FieldRef<"UserAccount", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UserAccount findUnique
   */
  export type UserAccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserAccountInclude<ExtArgs> | null
    /**
     * Filter, which UserAccount to fetch.
     */
    where: UserAccountWhereUniqueInput
  }

  /**
   * UserAccount findUniqueOrThrow
   */
  export type UserAccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserAccountInclude<ExtArgs> | null
    /**
     * Filter, which UserAccount to fetch.
     */
    where: UserAccountWhereUniqueInput
  }

  /**
   * UserAccount findFirst
   */
  export type UserAccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserAccountInclude<ExtArgs> | null
    /**
     * Filter, which UserAccount to fetch.
     */
    where?: UserAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserAccounts to fetch.
     */
    orderBy?: UserAccountOrderByWithRelationInput | UserAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserAccounts.
     */
    cursor?: UserAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserAccounts.
     */
    distinct?: UserAccountScalarFieldEnum | UserAccountScalarFieldEnum[]
  }

  /**
   * UserAccount findFirstOrThrow
   */
  export type UserAccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserAccountInclude<ExtArgs> | null
    /**
     * Filter, which UserAccount to fetch.
     */
    where?: UserAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserAccounts to fetch.
     */
    orderBy?: UserAccountOrderByWithRelationInput | UserAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserAccounts.
     */
    cursor?: UserAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserAccounts.
     */
    distinct?: UserAccountScalarFieldEnum | UserAccountScalarFieldEnum[]
  }

  /**
   * UserAccount findMany
   */
  export type UserAccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserAccountInclude<ExtArgs> | null
    /**
     * Filter, which UserAccounts to fetch.
     */
    where?: UserAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserAccounts to fetch.
     */
    orderBy?: UserAccountOrderByWithRelationInput | UserAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UserAccounts.
     */
    cursor?: UserAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserAccounts.
     */
    skip?: number
    distinct?: UserAccountScalarFieldEnum | UserAccountScalarFieldEnum[]
  }

  /**
   * UserAccount create
   */
  export type UserAccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserAccountInclude<ExtArgs> | null
    /**
     * The data needed to create a UserAccount.
     */
    data: XOR<UserAccountCreateInput, UserAccountUncheckedCreateInput>
  }

  /**
   * UserAccount createMany
   */
  export type UserAccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UserAccounts.
     */
    data: UserAccountCreateManyInput | UserAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UserAccount createManyAndReturn
   */
  export type UserAccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * The data used to create many UserAccounts.
     */
    data: UserAccountCreateManyInput | UserAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UserAccount update
   */
  export type UserAccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserAccountInclude<ExtArgs> | null
    /**
     * The data needed to update a UserAccount.
     */
    data: XOR<UserAccountUpdateInput, UserAccountUncheckedUpdateInput>
    /**
     * Choose, which UserAccount to update.
     */
    where: UserAccountWhereUniqueInput
  }

  /**
   * UserAccount updateMany
   */
  export type UserAccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UserAccounts.
     */
    data: XOR<UserAccountUpdateManyMutationInput, UserAccountUncheckedUpdateManyInput>
    /**
     * Filter which UserAccounts to update
     */
    where?: UserAccountWhereInput
    /**
     * Limit how many UserAccounts to update.
     */
    limit?: number
  }

  /**
   * UserAccount updateManyAndReturn
   */
  export type UserAccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * The data used to update UserAccounts.
     */
    data: XOR<UserAccountUpdateManyMutationInput, UserAccountUncheckedUpdateManyInput>
    /**
     * Filter which UserAccounts to update
     */
    where?: UserAccountWhereInput
    /**
     * Limit how many UserAccounts to update.
     */
    limit?: number
  }

  /**
   * UserAccount upsert
   */
  export type UserAccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserAccountInclude<ExtArgs> | null
    /**
     * The filter to search for the UserAccount to update in case it exists.
     */
    where: UserAccountWhereUniqueInput
    /**
     * In case the UserAccount found by the `where` argument doesn't exist, create a new UserAccount with this data.
     */
    create: XOR<UserAccountCreateInput, UserAccountUncheckedCreateInput>
    /**
     * In case the UserAccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserAccountUpdateInput, UserAccountUncheckedUpdateInput>
  }

  /**
   * UserAccount delete
   */
  export type UserAccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserAccountInclude<ExtArgs> | null
    /**
     * Filter which UserAccount to delete.
     */
    where: UserAccountWhereUniqueInput
  }

  /**
   * UserAccount deleteMany
   */
  export type UserAccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserAccounts to delete
     */
    where?: UserAccountWhereInput
    /**
     * Limit how many UserAccounts to delete.
     */
    limit?: number
  }

  /**
   * UserAccount.transactionGroups
   */
  export type UserAccount$transactionGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
    where?: TransactionGroupWhereInput
    orderBy?: TransactionGroupOrderByWithRelationInput | TransactionGroupOrderByWithRelationInput[]
    cursor?: TransactionGroupWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionGroupScalarFieldEnum | TransactionGroupScalarFieldEnum[]
  }

  /**
   * UserAccount.transactionCategories
   */
  export type UserAccount$transactionCategoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    where?: TransactionCategoryWhereInput
    orderBy?: TransactionCategoryOrderByWithRelationInput | TransactionCategoryOrderByWithRelationInput[]
    cursor?: TransactionCategoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionCategoryScalarFieldEnum | TransactionCategoryScalarFieldEnum[]
  }

  /**
   * UserAccount.importTemplates
   */
  export type UserAccount$importTemplatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
    where?: ImportTemplateWhereInput
    orderBy?: ImportTemplateOrderByWithRelationInput | ImportTemplateOrderByWithRelationInput[]
    cursor?: ImportTemplateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ImportTemplateScalarFieldEnum | ImportTemplateScalarFieldEnum[]
  }

  /**
   * UserAccount.transactionMatches
   */
  export type UserAccount$transactionMatchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    where?: TransactionMatchWhereInput
    orderBy?: TransactionMatchOrderByWithRelationInput | TransactionMatchOrderByWithRelationInput[]
    cursor?: TransactionMatchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionMatchScalarFieldEnum | TransactionMatchScalarFieldEnum[]
  }

  /**
   * UserAccount.transactions
   */
  export type UserAccount$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    cursor?: TransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * UserAccount without action
   */
  export type UserAccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserAccount
     */
    select?: UserAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserAccount
     */
    omit?: UserAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserAccountInclude<ExtArgs> | null
  }


  /**
   * Model TransactionGroup
   */

  export type AggregateTransactionGroup = {
    _count: TransactionGroupCountAggregateOutputType | null
    _avg: TransactionGroupAvgAggregateOutputType | null
    _sum: TransactionGroupSumAggregateOutputType | null
    _min: TransactionGroupMinAggregateOutputType | null
    _max: TransactionGroupMaxAggregateOutputType | null
  }

  export type TransactionGroupAvgAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type TransactionGroupSumAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type TransactionGroupMinAggregateOutputType = {
    id: number | null
    userId: number | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionGroupMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionGroupCountAggregateOutputType = {
    id: number
    userId: number
    name: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TransactionGroupAvgAggregateInputType = {
    id?: true
    userId?: true
  }

  export type TransactionGroupSumAggregateInputType = {
    id?: true
    userId?: true
  }

  export type TransactionGroupMinAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionGroupMaxAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionGroupCountAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TransactionGroupAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransactionGroup to aggregate.
     */
    where?: TransactionGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionGroups to fetch.
     */
    orderBy?: TransactionGroupOrderByWithRelationInput | TransactionGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransactionGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TransactionGroups
    **/
    _count?: true | TransactionGroupCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransactionGroupAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransactionGroupSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransactionGroupMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransactionGroupMaxAggregateInputType
  }

  export type GetTransactionGroupAggregateType<T extends TransactionGroupAggregateArgs> = {
        [P in keyof T & keyof AggregateTransactionGroup]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransactionGroup[P]>
      : GetScalarType<T[P], AggregateTransactionGroup[P]>
  }




  export type TransactionGroupGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionGroupWhereInput
    orderBy?: TransactionGroupOrderByWithAggregationInput | TransactionGroupOrderByWithAggregationInput[]
    by: TransactionGroupScalarFieldEnum[] | TransactionGroupScalarFieldEnum
    having?: TransactionGroupScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransactionGroupCountAggregateInputType | true
    _avg?: TransactionGroupAvgAggregateInputType
    _sum?: TransactionGroupSumAggregateInputType
    _min?: TransactionGroupMinAggregateInputType
    _max?: TransactionGroupMaxAggregateInputType
  }

  export type TransactionGroupGroupByOutputType = {
    id: number
    userId: number
    name: string
    createdAt: Date
    updatedAt: Date
    _count: TransactionGroupCountAggregateOutputType | null
    _avg: TransactionGroupAvgAggregateOutputType | null
    _sum: TransactionGroupSumAggregateOutputType | null
    _min: TransactionGroupMinAggregateOutputType | null
    _max: TransactionGroupMaxAggregateOutputType | null
  }

  type GetTransactionGroupGroupByPayload<T extends TransactionGroupGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransactionGroupGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransactionGroupGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransactionGroupGroupByOutputType[P]>
            : GetScalarType<T[P], TransactionGroupGroupByOutputType[P]>
        }
      >
    >


  export type TransactionGroupSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    categories?: boolean | TransactionGroup$categoriesArgs<ExtArgs>
    _count?: boolean | TransactionGroupCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transactionGroup"]>

  export type TransactionGroupSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transactionGroup"]>

  export type TransactionGroupSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transactionGroup"]>

  export type TransactionGroupSelectScalar = {
    id?: boolean
    userId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TransactionGroupOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "name" | "createdAt" | "updatedAt", ExtArgs["result"]["transactionGroup"]>
  export type TransactionGroupInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    categories?: boolean | TransactionGroup$categoriesArgs<ExtArgs>
    _count?: boolean | TransactionGroupCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TransactionGroupIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
  }
  export type TransactionGroupIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
  }

  export type $TransactionGroupPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TransactionGroup"
    objects: {
      user: Prisma.$UserAccountPayload<ExtArgs>
      categories: Prisma.$TransactionCategoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      name: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["transactionGroup"]>
    composites: {}
  }

  type TransactionGroupGetPayload<S extends boolean | null | undefined | TransactionGroupDefaultArgs> = $Result.GetResult<Prisma.$TransactionGroupPayload, S>

  type TransactionGroupCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TransactionGroupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransactionGroupCountAggregateInputType | true
    }

  export interface TransactionGroupDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TransactionGroup'], meta: { name: 'TransactionGroup' } }
    /**
     * Find zero or one TransactionGroup that matches the filter.
     * @param {TransactionGroupFindUniqueArgs} args - Arguments to find a TransactionGroup
     * @example
     * // Get one TransactionGroup
     * const transactionGroup = await prisma.transactionGroup.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransactionGroupFindUniqueArgs>(args: SelectSubset<T, TransactionGroupFindUniqueArgs<ExtArgs>>): Prisma__TransactionGroupClient<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TransactionGroup that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransactionGroupFindUniqueOrThrowArgs} args - Arguments to find a TransactionGroup
     * @example
     * // Get one TransactionGroup
     * const transactionGroup = await prisma.transactionGroup.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransactionGroupFindUniqueOrThrowArgs>(args: SelectSubset<T, TransactionGroupFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransactionGroupClient<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TransactionGroup that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupFindFirstArgs} args - Arguments to find a TransactionGroup
     * @example
     * // Get one TransactionGroup
     * const transactionGroup = await prisma.transactionGroup.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransactionGroupFindFirstArgs>(args?: SelectSubset<T, TransactionGroupFindFirstArgs<ExtArgs>>): Prisma__TransactionGroupClient<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TransactionGroup that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupFindFirstOrThrowArgs} args - Arguments to find a TransactionGroup
     * @example
     * // Get one TransactionGroup
     * const transactionGroup = await prisma.transactionGroup.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransactionGroupFindFirstOrThrowArgs>(args?: SelectSubset<T, TransactionGroupFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransactionGroupClient<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TransactionGroups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TransactionGroups
     * const transactionGroups = await prisma.transactionGroup.findMany()
     * 
     * // Get first 10 TransactionGroups
     * const transactionGroups = await prisma.transactionGroup.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transactionGroupWithIdOnly = await prisma.transactionGroup.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TransactionGroupFindManyArgs>(args?: SelectSubset<T, TransactionGroupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TransactionGroup.
     * @param {TransactionGroupCreateArgs} args - Arguments to create a TransactionGroup.
     * @example
     * // Create one TransactionGroup
     * const TransactionGroup = await prisma.transactionGroup.create({
     *   data: {
     *     // ... data to create a TransactionGroup
     *   }
     * })
     * 
     */
    create<T extends TransactionGroupCreateArgs>(args: SelectSubset<T, TransactionGroupCreateArgs<ExtArgs>>): Prisma__TransactionGroupClient<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TransactionGroups.
     * @param {TransactionGroupCreateManyArgs} args - Arguments to create many TransactionGroups.
     * @example
     * // Create many TransactionGroups
     * const transactionGroup = await prisma.transactionGroup.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransactionGroupCreateManyArgs>(args?: SelectSubset<T, TransactionGroupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TransactionGroups and returns the data saved in the database.
     * @param {TransactionGroupCreateManyAndReturnArgs} args - Arguments to create many TransactionGroups.
     * @example
     * // Create many TransactionGroups
     * const transactionGroup = await prisma.transactionGroup.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TransactionGroups and only return the `id`
     * const transactionGroupWithIdOnly = await prisma.transactionGroup.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TransactionGroupCreateManyAndReturnArgs>(args?: SelectSubset<T, TransactionGroupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TransactionGroup.
     * @param {TransactionGroupDeleteArgs} args - Arguments to delete one TransactionGroup.
     * @example
     * // Delete one TransactionGroup
     * const TransactionGroup = await prisma.transactionGroup.delete({
     *   where: {
     *     // ... filter to delete one TransactionGroup
     *   }
     * })
     * 
     */
    delete<T extends TransactionGroupDeleteArgs>(args: SelectSubset<T, TransactionGroupDeleteArgs<ExtArgs>>): Prisma__TransactionGroupClient<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TransactionGroup.
     * @param {TransactionGroupUpdateArgs} args - Arguments to update one TransactionGroup.
     * @example
     * // Update one TransactionGroup
     * const transactionGroup = await prisma.transactionGroup.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransactionGroupUpdateArgs>(args: SelectSubset<T, TransactionGroupUpdateArgs<ExtArgs>>): Prisma__TransactionGroupClient<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TransactionGroups.
     * @param {TransactionGroupDeleteManyArgs} args - Arguments to filter TransactionGroups to delete.
     * @example
     * // Delete a few TransactionGroups
     * const { count } = await prisma.transactionGroup.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransactionGroupDeleteManyArgs>(args?: SelectSubset<T, TransactionGroupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransactionGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TransactionGroups
     * const transactionGroup = await prisma.transactionGroup.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransactionGroupUpdateManyArgs>(args: SelectSubset<T, TransactionGroupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransactionGroups and returns the data updated in the database.
     * @param {TransactionGroupUpdateManyAndReturnArgs} args - Arguments to update many TransactionGroups.
     * @example
     * // Update many TransactionGroups
     * const transactionGroup = await prisma.transactionGroup.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TransactionGroups and only return the `id`
     * const transactionGroupWithIdOnly = await prisma.transactionGroup.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TransactionGroupUpdateManyAndReturnArgs>(args: SelectSubset<T, TransactionGroupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TransactionGroup.
     * @param {TransactionGroupUpsertArgs} args - Arguments to update or create a TransactionGroup.
     * @example
     * // Update or create a TransactionGroup
     * const transactionGroup = await prisma.transactionGroup.upsert({
     *   create: {
     *     // ... data to create a TransactionGroup
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TransactionGroup we want to update
     *   }
     * })
     */
    upsert<T extends TransactionGroupUpsertArgs>(args: SelectSubset<T, TransactionGroupUpsertArgs<ExtArgs>>): Prisma__TransactionGroupClient<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TransactionGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupCountArgs} args - Arguments to filter TransactionGroups to count.
     * @example
     * // Count the number of TransactionGroups
     * const count = await prisma.transactionGroup.count({
     *   where: {
     *     // ... the filter for the TransactionGroups we want to count
     *   }
     * })
    **/
    count<T extends TransactionGroupCountArgs>(
      args?: Subset<T, TransactionGroupCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransactionGroupCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TransactionGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransactionGroupAggregateArgs>(args: Subset<T, TransactionGroupAggregateArgs>): Prisma.PrismaPromise<GetTransactionGroupAggregateType<T>>

    /**
     * Group by TransactionGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TransactionGroupGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransactionGroupGroupByArgs['orderBy'] }
        : { orderBy?: TransactionGroupGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TransactionGroupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransactionGroupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TransactionGroup model
   */
  readonly fields: TransactionGroupFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TransactionGroup.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransactionGroupClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserAccountDefaultArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    categories<T extends TransactionGroup$categoriesArgs<ExtArgs> = {}>(args?: Subset<T, TransactionGroup$categoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TransactionGroup model
   */
  interface TransactionGroupFieldRefs {
    readonly id: FieldRef<"TransactionGroup", 'Int'>
    readonly userId: FieldRef<"TransactionGroup", 'Int'>
    readonly name: FieldRef<"TransactionGroup", 'String'>
    readonly createdAt: FieldRef<"TransactionGroup", 'DateTime'>
    readonly updatedAt: FieldRef<"TransactionGroup", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TransactionGroup findUnique
   */
  export type TransactionGroupFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
    /**
     * Filter, which TransactionGroup to fetch.
     */
    where: TransactionGroupWhereUniqueInput
  }

  /**
   * TransactionGroup findUniqueOrThrow
   */
  export type TransactionGroupFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
    /**
     * Filter, which TransactionGroup to fetch.
     */
    where: TransactionGroupWhereUniqueInput
  }

  /**
   * TransactionGroup findFirst
   */
  export type TransactionGroupFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
    /**
     * Filter, which TransactionGroup to fetch.
     */
    where?: TransactionGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionGroups to fetch.
     */
    orderBy?: TransactionGroupOrderByWithRelationInput | TransactionGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransactionGroups.
     */
    cursor?: TransactionGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransactionGroups.
     */
    distinct?: TransactionGroupScalarFieldEnum | TransactionGroupScalarFieldEnum[]
  }

  /**
   * TransactionGroup findFirstOrThrow
   */
  export type TransactionGroupFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
    /**
     * Filter, which TransactionGroup to fetch.
     */
    where?: TransactionGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionGroups to fetch.
     */
    orderBy?: TransactionGroupOrderByWithRelationInput | TransactionGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransactionGroups.
     */
    cursor?: TransactionGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransactionGroups.
     */
    distinct?: TransactionGroupScalarFieldEnum | TransactionGroupScalarFieldEnum[]
  }

  /**
   * TransactionGroup findMany
   */
  export type TransactionGroupFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
    /**
     * Filter, which TransactionGroups to fetch.
     */
    where?: TransactionGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionGroups to fetch.
     */
    orderBy?: TransactionGroupOrderByWithRelationInput | TransactionGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TransactionGroups.
     */
    cursor?: TransactionGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionGroups.
     */
    skip?: number
    distinct?: TransactionGroupScalarFieldEnum | TransactionGroupScalarFieldEnum[]
  }

  /**
   * TransactionGroup create
   */
  export type TransactionGroupCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
    /**
     * The data needed to create a TransactionGroup.
     */
    data: XOR<TransactionGroupCreateInput, TransactionGroupUncheckedCreateInput>
  }

  /**
   * TransactionGroup createMany
   */
  export type TransactionGroupCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TransactionGroups.
     */
    data: TransactionGroupCreateManyInput | TransactionGroupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TransactionGroup createManyAndReturn
   */
  export type TransactionGroupCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * The data used to create many TransactionGroups.
     */
    data: TransactionGroupCreateManyInput | TransactionGroupCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TransactionGroup update
   */
  export type TransactionGroupUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
    /**
     * The data needed to update a TransactionGroup.
     */
    data: XOR<TransactionGroupUpdateInput, TransactionGroupUncheckedUpdateInput>
    /**
     * Choose, which TransactionGroup to update.
     */
    where: TransactionGroupWhereUniqueInput
  }

  /**
   * TransactionGroup updateMany
   */
  export type TransactionGroupUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TransactionGroups.
     */
    data: XOR<TransactionGroupUpdateManyMutationInput, TransactionGroupUncheckedUpdateManyInput>
    /**
     * Filter which TransactionGroups to update
     */
    where?: TransactionGroupWhereInput
    /**
     * Limit how many TransactionGroups to update.
     */
    limit?: number
  }

  /**
   * TransactionGroup updateManyAndReturn
   */
  export type TransactionGroupUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * The data used to update TransactionGroups.
     */
    data: XOR<TransactionGroupUpdateManyMutationInput, TransactionGroupUncheckedUpdateManyInput>
    /**
     * Filter which TransactionGroups to update
     */
    where?: TransactionGroupWhereInput
    /**
     * Limit how many TransactionGroups to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TransactionGroup upsert
   */
  export type TransactionGroupUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
    /**
     * The filter to search for the TransactionGroup to update in case it exists.
     */
    where: TransactionGroupWhereUniqueInput
    /**
     * In case the TransactionGroup found by the `where` argument doesn't exist, create a new TransactionGroup with this data.
     */
    create: XOR<TransactionGroupCreateInput, TransactionGroupUncheckedCreateInput>
    /**
     * In case the TransactionGroup was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransactionGroupUpdateInput, TransactionGroupUncheckedUpdateInput>
  }

  /**
   * TransactionGroup delete
   */
  export type TransactionGroupDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
    /**
     * Filter which TransactionGroup to delete.
     */
    where: TransactionGroupWhereUniqueInput
  }

  /**
   * TransactionGroup deleteMany
   */
  export type TransactionGroupDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransactionGroups to delete
     */
    where?: TransactionGroupWhereInput
    /**
     * Limit how many TransactionGroups to delete.
     */
    limit?: number
  }

  /**
   * TransactionGroup.categories
   */
  export type TransactionGroup$categoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    where?: TransactionCategoryWhereInput
    orderBy?: TransactionCategoryOrderByWithRelationInput | TransactionCategoryOrderByWithRelationInput[]
    cursor?: TransactionCategoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionCategoryScalarFieldEnum | TransactionCategoryScalarFieldEnum[]
  }

  /**
   * TransactionGroup without action
   */
  export type TransactionGroupDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionGroup
     */
    select?: TransactionGroupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionGroup
     */
    omit?: TransactionGroupOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionGroupInclude<ExtArgs> | null
  }


  /**
   * Model TransactionCategory
   */

  export type AggregateTransactionCategory = {
    _count: TransactionCategoryCountAggregateOutputType | null
    _avg: TransactionCategoryAvgAggregateOutputType | null
    _sum: TransactionCategorySumAggregateOutputType | null
    _min: TransactionCategoryMinAggregateOutputType | null
    _max: TransactionCategoryMaxAggregateOutputType | null
  }

  export type TransactionCategoryAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    groupId: number | null
  }

  export type TransactionCategorySumAggregateOutputType = {
    id: number | null
    userId: number | null
    groupId: number | null
  }

  export type TransactionCategoryMinAggregateOutputType = {
    id: number | null
    userId: number | null
    name: string | null
    groupId: number | null
    type: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionCategoryMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    name: string | null
    groupId: number | null
    type: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionCategoryCountAggregateOutputType = {
    id: number
    userId: number
    name: number
    groupId: number
    type: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TransactionCategoryAvgAggregateInputType = {
    id?: true
    userId?: true
    groupId?: true
  }

  export type TransactionCategorySumAggregateInputType = {
    id?: true
    userId?: true
    groupId?: true
  }

  export type TransactionCategoryMinAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    groupId?: true
    type?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionCategoryMaxAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    groupId?: true
    type?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionCategoryCountAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    groupId?: true
    type?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TransactionCategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransactionCategory to aggregate.
     */
    where?: TransactionCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionCategories to fetch.
     */
    orderBy?: TransactionCategoryOrderByWithRelationInput | TransactionCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransactionCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TransactionCategories
    **/
    _count?: true | TransactionCategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransactionCategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransactionCategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransactionCategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransactionCategoryMaxAggregateInputType
  }

  export type GetTransactionCategoryAggregateType<T extends TransactionCategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateTransactionCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransactionCategory[P]>
      : GetScalarType<T[P], AggregateTransactionCategory[P]>
  }




  export type TransactionCategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionCategoryWhereInput
    orderBy?: TransactionCategoryOrderByWithAggregationInput | TransactionCategoryOrderByWithAggregationInput[]
    by: TransactionCategoryScalarFieldEnum[] | TransactionCategoryScalarFieldEnum
    having?: TransactionCategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransactionCategoryCountAggregateInputType | true
    _avg?: TransactionCategoryAvgAggregateInputType
    _sum?: TransactionCategorySumAggregateInputType
    _min?: TransactionCategoryMinAggregateInputType
    _max?: TransactionCategoryMaxAggregateInputType
  }

  export type TransactionCategoryGroupByOutputType = {
    id: number
    userId: number
    name: string
    groupId: number
    type: string
    createdAt: Date
    updatedAt: Date
    _count: TransactionCategoryCountAggregateOutputType | null
    _avg: TransactionCategoryAvgAggregateOutputType | null
    _sum: TransactionCategorySumAggregateOutputType | null
    _min: TransactionCategoryMinAggregateOutputType | null
    _max: TransactionCategoryMaxAggregateOutputType | null
  }

  type GetTransactionCategoryGroupByPayload<T extends TransactionCategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransactionCategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransactionCategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransactionCategoryGroupByOutputType[P]>
            : GetScalarType<T[P], TransactionCategoryGroupByOutputType[P]>
        }
      >
    >


  export type TransactionCategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    groupId?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    group?: boolean | TransactionGroupDefaultArgs<ExtArgs>
    matches?: boolean | TransactionCategory$matchesArgs<ExtArgs>
    _count?: boolean | TransactionCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transactionCategory"]>

  export type TransactionCategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    groupId?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    group?: boolean | TransactionGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transactionCategory"]>

  export type TransactionCategorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    groupId?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    group?: boolean | TransactionGroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transactionCategory"]>

  export type TransactionCategorySelectScalar = {
    id?: boolean
    userId?: boolean
    name?: boolean
    groupId?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TransactionCategoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "name" | "groupId" | "type" | "createdAt" | "updatedAt", ExtArgs["result"]["transactionCategory"]>
  export type TransactionCategoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    group?: boolean | TransactionGroupDefaultArgs<ExtArgs>
    matches?: boolean | TransactionCategory$matchesArgs<ExtArgs>
    _count?: boolean | TransactionCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TransactionCategoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    group?: boolean | TransactionGroupDefaultArgs<ExtArgs>
  }
  export type TransactionCategoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    group?: boolean | TransactionGroupDefaultArgs<ExtArgs>
  }

  export type $TransactionCategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TransactionCategory"
    objects: {
      user: Prisma.$UserAccountPayload<ExtArgs>
      group: Prisma.$TransactionGroupPayload<ExtArgs>
      matches: Prisma.$TransactionMatchPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      name: string
      groupId: number
      type: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["transactionCategory"]>
    composites: {}
  }

  type TransactionCategoryGetPayload<S extends boolean | null | undefined | TransactionCategoryDefaultArgs> = $Result.GetResult<Prisma.$TransactionCategoryPayload, S>

  type TransactionCategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TransactionCategoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransactionCategoryCountAggregateInputType | true
    }

  export interface TransactionCategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TransactionCategory'], meta: { name: 'TransactionCategory' } }
    /**
     * Find zero or one TransactionCategory that matches the filter.
     * @param {TransactionCategoryFindUniqueArgs} args - Arguments to find a TransactionCategory
     * @example
     * // Get one TransactionCategory
     * const transactionCategory = await prisma.transactionCategory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransactionCategoryFindUniqueArgs>(args: SelectSubset<T, TransactionCategoryFindUniqueArgs<ExtArgs>>): Prisma__TransactionCategoryClient<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TransactionCategory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransactionCategoryFindUniqueOrThrowArgs} args - Arguments to find a TransactionCategory
     * @example
     * // Get one TransactionCategory
     * const transactionCategory = await prisma.transactionCategory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransactionCategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, TransactionCategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransactionCategoryClient<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TransactionCategory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCategoryFindFirstArgs} args - Arguments to find a TransactionCategory
     * @example
     * // Get one TransactionCategory
     * const transactionCategory = await prisma.transactionCategory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransactionCategoryFindFirstArgs>(args?: SelectSubset<T, TransactionCategoryFindFirstArgs<ExtArgs>>): Prisma__TransactionCategoryClient<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TransactionCategory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCategoryFindFirstOrThrowArgs} args - Arguments to find a TransactionCategory
     * @example
     * // Get one TransactionCategory
     * const transactionCategory = await prisma.transactionCategory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransactionCategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, TransactionCategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransactionCategoryClient<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TransactionCategories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TransactionCategories
     * const transactionCategories = await prisma.transactionCategory.findMany()
     * 
     * // Get first 10 TransactionCategories
     * const transactionCategories = await prisma.transactionCategory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transactionCategoryWithIdOnly = await prisma.transactionCategory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TransactionCategoryFindManyArgs>(args?: SelectSubset<T, TransactionCategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TransactionCategory.
     * @param {TransactionCategoryCreateArgs} args - Arguments to create a TransactionCategory.
     * @example
     * // Create one TransactionCategory
     * const TransactionCategory = await prisma.transactionCategory.create({
     *   data: {
     *     // ... data to create a TransactionCategory
     *   }
     * })
     * 
     */
    create<T extends TransactionCategoryCreateArgs>(args: SelectSubset<T, TransactionCategoryCreateArgs<ExtArgs>>): Prisma__TransactionCategoryClient<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TransactionCategories.
     * @param {TransactionCategoryCreateManyArgs} args - Arguments to create many TransactionCategories.
     * @example
     * // Create many TransactionCategories
     * const transactionCategory = await prisma.transactionCategory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransactionCategoryCreateManyArgs>(args?: SelectSubset<T, TransactionCategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TransactionCategories and returns the data saved in the database.
     * @param {TransactionCategoryCreateManyAndReturnArgs} args - Arguments to create many TransactionCategories.
     * @example
     * // Create many TransactionCategories
     * const transactionCategory = await prisma.transactionCategory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TransactionCategories and only return the `id`
     * const transactionCategoryWithIdOnly = await prisma.transactionCategory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TransactionCategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, TransactionCategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TransactionCategory.
     * @param {TransactionCategoryDeleteArgs} args - Arguments to delete one TransactionCategory.
     * @example
     * // Delete one TransactionCategory
     * const TransactionCategory = await prisma.transactionCategory.delete({
     *   where: {
     *     // ... filter to delete one TransactionCategory
     *   }
     * })
     * 
     */
    delete<T extends TransactionCategoryDeleteArgs>(args: SelectSubset<T, TransactionCategoryDeleteArgs<ExtArgs>>): Prisma__TransactionCategoryClient<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TransactionCategory.
     * @param {TransactionCategoryUpdateArgs} args - Arguments to update one TransactionCategory.
     * @example
     * // Update one TransactionCategory
     * const transactionCategory = await prisma.transactionCategory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransactionCategoryUpdateArgs>(args: SelectSubset<T, TransactionCategoryUpdateArgs<ExtArgs>>): Prisma__TransactionCategoryClient<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TransactionCategories.
     * @param {TransactionCategoryDeleteManyArgs} args - Arguments to filter TransactionCategories to delete.
     * @example
     * // Delete a few TransactionCategories
     * const { count } = await prisma.transactionCategory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransactionCategoryDeleteManyArgs>(args?: SelectSubset<T, TransactionCategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransactionCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TransactionCategories
     * const transactionCategory = await prisma.transactionCategory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransactionCategoryUpdateManyArgs>(args: SelectSubset<T, TransactionCategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransactionCategories and returns the data updated in the database.
     * @param {TransactionCategoryUpdateManyAndReturnArgs} args - Arguments to update many TransactionCategories.
     * @example
     * // Update many TransactionCategories
     * const transactionCategory = await prisma.transactionCategory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TransactionCategories and only return the `id`
     * const transactionCategoryWithIdOnly = await prisma.transactionCategory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TransactionCategoryUpdateManyAndReturnArgs>(args: SelectSubset<T, TransactionCategoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TransactionCategory.
     * @param {TransactionCategoryUpsertArgs} args - Arguments to update or create a TransactionCategory.
     * @example
     * // Update or create a TransactionCategory
     * const transactionCategory = await prisma.transactionCategory.upsert({
     *   create: {
     *     // ... data to create a TransactionCategory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TransactionCategory we want to update
     *   }
     * })
     */
    upsert<T extends TransactionCategoryUpsertArgs>(args: SelectSubset<T, TransactionCategoryUpsertArgs<ExtArgs>>): Prisma__TransactionCategoryClient<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TransactionCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCategoryCountArgs} args - Arguments to filter TransactionCategories to count.
     * @example
     * // Count the number of TransactionCategories
     * const count = await prisma.transactionCategory.count({
     *   where: {
     *     // ... the filter for the TransactionCategories we want to count
     *   }
     * })
    **/
    count<T extends TransactionCategoryCountArgs>(
      args?: Subset<T, TransactionCategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransactionCategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TransactionCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransactionCategoryAggregateArgs>(args: Subset<T, TransactionCategoryAggregateArgs>): Prisma.PrismaPromise<GetTransactionCategoryAggregateType<T>>

    /**
     * Group by TransactionCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCategoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TransactionCategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransactionCategoryGroupByArgs['orderBy'] }
        : { orderBy?: TransactionCategoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TransactionCategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransactionCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TransactionCategory model
   */
  readonly fields: TransactionCategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TransactionCategory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransactionCategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserAccountDefaultArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    group<T extends TransactionGroupDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TransactionGroupDefaultArgs<ExtArgs>>): Prisma__TransactionGroupClient<$Result.GetResult<Prisma.$TransactionGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    matches<T extends TransactionCategory$matchesArgs<ExtArgs> = {}>(args?: Subset<T, TransactionCategory$matchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TransactionCategory model
   */
  interface TransactionCategoryFieldRefs {
    readonly id: FieldRef<"TransactionCategory", 'Int'>
    readonly userId: FieldRef<"TransactionCategory", 'Int'>
    readonly name: FieldRef<"TransactionCategory", 'String'>
    readonly groupId: FieldRef<"TransactionCategory", 'Int'>
    readonly type: FieldRef<"TransactionCategory", 'String'>
    readonly createdAt: FieldRef<"TransactionCategory", 'DateTime'>
    readonly updatedAt: FieldRef<"TransactionCategory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TransactionCategory findUnique
   */
  export type TransactionCategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    /**
     * Filter, which TransactionCategory to fetch.
     */
    where: TransactionCategoryWhereUniqueInput
  }

  /**
   * TransactionCategory findUniqueOrThrow
   */
  export type TransactionCategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    /**
     * Filter, which TransactionCategory to fetch.
     */
    where: TransactionCategoryWhereUniqueInput
  }

  /**
   * TransactionCategory findFirst
   */
  export type TransactionCategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    /**
     * Filter, which TransactionCategory to fetch.
     */
    where?: TransactionCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionCategories to fetch.
     */
    orderBy?: TransactionCategoryOrderByWithRelationInput | TransactionCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransactionCategories.
     */
    cursor?: TransactionCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransactionCategories.
     */
    distinct?: TransactionCategoryScalarFieldEnum | TransactionCategoryScalarFieldEnum[]
  }

  /**
   * TransactionCategory findFirstOrThrow
   */
  export type TransactionCategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    /**
     * Filter, which TransactionCategory to fetch.
     */
    where?: TransactionCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionCategories to fetch.
     */
    orderBy?: TransactionCategoryOrderByWithRelationInput | TransactionCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransactionCategories.
     */
    cursor?: TransactionCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransactionCategories.
     */
    distinct?: TransactionCategoryScalarFieldEnum | TransactionCategoryScalarFieldEnum[]
  }

  /**
   * TransactionCategory findMany
   */
  export type TransactionCategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    /**
     * Filter, which TransactionCategories to fetch.
     */
    where?: TransactionCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionCategories to fetch.
     */
    orderBy?: TransactionCategoryOrderByWithRelationInput | TransactionCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TransactionCategories.
     */
    cursor?: TransactionCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionCategories.
     */
    skip?: number
    distinct?: TransactionCategoryScalarFieldEnum | TransactionCategoryScalarFieldEnum[]
  }

  /**
   * TransactionCategory create
   */
  export type TransactionCategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    /**
     * The data needed to create a TransactionCategory.
     */
    data: XOR<TransactionCategoryCreateInput, TransactionCategoryUncheckedCreateInput>
  }

  /**
   * TransactionCategory createMany
   */
  export type TransactionCategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TransactionCategories.
     */
    data: TransactionCategoryCreateManyInput | TransactionCategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TransactionCategory createManyAndReturn
   */
  export type TransactionCategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * The data used to create many TransactionCategories.
     */
    data: TransactionCategoryCreateManyInput | TransactionCategoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TransactionCategory update
   */
  export type TransactionCategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    /**
     * The data needed to update a TransactionCategory.
     */
    data: XOR<TransactionCategoryUpdateInput, TransactionCategoryUncheckedUpdateInput>
    /**
     * Choose, which TransactionCategory to update.
     */
    where: TransactionCategoryWhereUniqueInput
  }

  /**
   * TransactionCategory updateMany
   */
  export type TransactionCategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TransactionCategories.
     */
    data: XOR<TransactionCategoryUpdateManyMutationInput, TransactionCategoryUncheckedUpdateManyInput>
    /**
     * Filter which TransactionCategories to update
     */
    where?: TransactionCategoryWhereInput
    /**
     * Limit how many TransactionCategories to update.
     */
    limit?: number
  }

  /**
   * TransactionCategory updateManyAndReturn
   */
  export type TransactionCategoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * The data used to update TransactionCategories.
     */
    data: XOR<TransactionCategoryUpdateManyMutationInput, TransactionCategoryUncheckedUpdateManyInput>
    /**
     * Filter which TransactionCategories to update
     */
    where?: TransactionCategoryWhereInput
    /**
     * Limit how many TransactionCategories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TransactionCategory upsert
   */
  export type TransactionCategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    /**
     * The filter to search for the TransactionCategory to update in case it exists.
     */
    where: TransactionCategoryWhereUniqueInput
    /**
     * In case the TransactionCategory found by the `where` argument doesn't exist, create a new TransactionCategory with this data.
     */
    create: XOR<TransactionCategoryCreateInput, TransactionCategoryUncheckedCreateInput>
    /**
     * In case the TransactionCategory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransactionCategoryUpdateInput, TransactionCategoryUncheckedUpdateInput>
  }

  /**
   * TransactionCategory delete
   */
  export type TransactionCategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
    /**
     * Filter which TransactionCategory to delete.
     */
    where: TransactionCategoryWhereUniqueInput
  }

  /**
   * TransactionCategory deleteMany
   */
  export type TransactionCategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransactionCategories to delete
     */
    where?: TransactionCategoryWhereInput
    /**
     * Limit how many TransactionCategories to delete.
     */
    limit?: number
  }

  /**
   * TransactionCategory.matches
   */
  export type TransactionCategory$matchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    where?: TransactionMatchWhereInput
    orderBy?: TransactionMatchOrderByWithRelationInput | TransactionMatchOrderByWithRelationInput[]
    cursor?: TransactionMatchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionMatchScalarFieldEnum | TransactionMatchScalarFieldEnum[]
  }

  /**
   * TransactionCategory without action
   */
  export type TransactionCategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCategory
     */
    select?: TransactionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionCategory
     */
    omit?: TransactionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionCategoryInclude<ExtArgs> | null
  }


  /**
   * Model ImportTemplate
   */

  export type AggregateImportTemplate = {
    _count: ImportTemplateCountAggregateOutputType | null
    _avg: ImportTemplateAvgAggregateOutputType | null
    _sum: ImportTemplateSumAggregateOutputType | null
    _min: ImportTemplateMinAggregateOutputType | null
    _max: ImportTemplateMaxAggregateOutputType | null
  }

  export type ImportTemplateAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    dateColumn: number | null
    descriptionColumn: number | null
    bankAccountColumn: number | null
    amountColumn: number | null
    creditColumn: number | null
    debitColumn: number | null
  }

  export type ImportTemplateSumAggregateOutputType = {
    id: number | null
    userId: number | null
    dateColumn: number | null
    descriptionColumn: number | null
    bankAccountColumn: number | null
    amountColumn: number | null
    creditColumn: number | null
    debitColumn: number | null
  }

  export type ImportTemplateMinAggregateOutputType = {
    id: number | null
    userId: number | null
    name: string | null
    dateColumn: number | null
    descriptionColumn: number | null
    bankAccountColumn: number | null
    amountColumn: number | null
    creditColumn: number | null
    debitColumn: number | null
    hasSingleAmountColumn: boolean | null
    dateFormat: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ImportTemplateMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    name: string | null
    dateColumn: number | null
    descriptionColumn: number | null
    bankAccountColumn: number | null
    amountColumn: number | null
    creditColumn: number | null
    debitColumn: number | null
    hasSingleAmountColumn: boolean | null
    dateFormat: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ImportTemplateCountAggregateOutputType = {
    id: number
    userId: number
    name: number
    dateColumn: number
    descriptionColumn: number
    bankAccountColumn: number
    amountColumn: number
    creditColumn: number
    debitColumn: number
    hasSingleAmountColumn: number
    dateFormat: number
    excludePatterns: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ImportTemplateAvgAggregateInputType = {
    id?: true
    userId?: true
    dateColumn?: true
    descriptionColumn?: true
    bankAccountColumn?: true
    amountColumn?: true
    creditColumn?: true
    debitColumn?: true
  }

  export type ImportTemplateSumAggregateInputType = {
    id?: true
    userId?: true
    dateColumn?: true
    descriptionColumn?: true
    bankAccountColumn?: true
    amountColumn?: true
    creditColumn?: true
    debitColumn?: true
  }

  export type ImportTemplateMinAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    dateColumn?: true
    descriptionColumn?: true
    bankAccountColumn?: true
    amountColumn?: true
    creditColumn?: true
    debitColumn?: true
    hasSingleAmountColumn?: true
    dateFormat?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ImportTemplateMaxAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    dateColumn?: true
    descriptionColumn?: true
    bankAccountColumn?: true
    amountColumn?: true
    creditColumn?: true
    debitColumn?: true
    hasSingleAmountColumn?: true
    dateFormat?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ImportTemplateCountAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    dateColumn?: true
    descriptionColumn?: true
    bankAccountColumn?: true
    amountColumn?: true
    creditColumn?: true
    debitColumn?: true
    hasSingleAmountColumn?: true
    dateFormat?: true
    excludePatterns?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ImportTemplateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ImportTemplate to aggregate.
     */
    where?: ImportTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ImportTemplates to fetch.
     */
    orderBy?: ImportTemplateOrderByWithRelationInput | ImportTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ImportTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ImportTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ImportTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ImportTemplates
    **/
    _count?: true | ImportTemplateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ImportTemplateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ImportTemplateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ImportTemplateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ImportTemplateMaxAggregateInputType
  }

  export type GetImportTemplateAggregateType<T extends ImportTemplateAggregateArgs> = {
        [P in keyof T & keyof AggregateImportTemplate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateImportTemplate[P]>
      : GetScalarType<T[P], AggregateImportTemplate[P]>
  }




  export type ImportTemplateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ImportTemplateWhereInput
    orderBy?: ImportTemplateOrderByWithAggregationInput | ImportTemplateOrderByWithAggregationInput[]
    by: ImportTemplateScalarFieldEnum[] | ImportTemplateScalarFieldEnum
    having?: ImportTemplateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ImportTemplateCountAggregateInputType | true
    _avg?: ImportTemplateAvgAggregateInputType
    _sum?: ImportTemplateSumAggregateInputType
    _min?: ImportTemplateMinAggregateInputType
    _max?: ImportTemplateMaxAggregateInputType
  }

  export type ImportTemplateGroupByOutputType = {
    id: number
    userId: number
    name: string
    dateColumn: number
    descriptionColumn: number
    bankAccountColumn: number
    amountColumn: number | null
    creditColumn: number | null
    debitColumn: number | null
    hasSingleAmountColumn: boolean
    dateFormat: string
    excludePatterns: string[]
    createdAt: Date
    updatedAt: Date
    _count: ImportTemplateCountAggregateOutputType | null
    _avg: ImportTemplateAvgAggregateOutputType | null
    _sum: ImportTemplateSumAggregateOutputType | null
    _min: ImportTemplateMinAggregateOutputType | null
    _max: ImportTemplateMaxAggregateOutputType | null
  }

  type GetImportTemplateGroupByPayload<T extends ImportTemplateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ImportTemplateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ImportTemplateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ImportTemplateGroupByOutputType[P]>
            : GetScalarType<T[P], ImportTemplateGroupByOutputType[P]>
        }
      >
    >


  export type ImportTemplateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    dateColumn?: boolean
    descriptionColumn?: boolean
    bankAccountColumn?: boolean
    amountColumn?: boolean
    creditColumn?: boolean
    debitColumn?: boolean
    hasSingleAmountColumn?: boolean
    dateFormat?: boolean
    excludePatterns?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    transactions?: boolean | ImportTemplate$transactionsArgs<ExtArgs>
    _count?: boolean | ImportTemplateCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["importTemplate"]>

  export type ImportTemplateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    dateColumn?: boolean
    descriptionColumn?: boolean
    bankAccountColumn?: boolean
    amountColumn?: boolean
    creditColumn?: boolean
    debitColumn?: boolean
    hasSingleAmountColumn?: boolean
    dateFormat?: boolean
    excludePatterns?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["importTemplate"]>

  export type ImportTemplateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    dateColumn?: boolean
    descriptionColumn?: boolean
    bankAccountColumn?: boolean
    amountColumn?: boolean
    creditColumn?: boolean
    debitColumn?: boolean
    hasSingleAmountColumn?: boolean
    dateFormat?: boolean
    excludePatterns?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["importTemplate"]>

  export type ImportTemplateSelectScalar = {
    id?: boolean
    userId?: boolean
    name?: boolean
    dateColumn?: boolean
    descriptionColumn?: boolean
    bankAccountColumn?: boolean
    amountColumn?: boolean
    creditColumn?: boolean
    debitColumn?: boolean
    hasSingleAmountColumn?: boolean
    dateFormat?: boolean
    excludePatterns?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ImportTemplateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "name" | "dateColumn" | "descriptionColumn" | "bankAccountColumn" | "amountColumn" | "creditColumn" | "debitColumn" | "hasSingleAmountColumn" | "dateFormat" | "excludePatterns" | "createdAt" | "updatedAt", ExtArgs["result"]["importTemplate"]>
  export type ImportTemplateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    transactions?: boolean | ImportTemplate$transactionsArgs<ExtArgs>
    _count?: boolean | ImportTemplateCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ImportTemplateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
  }
  export type ImportTemplateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
  }

  export type $ImportTemplatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ImportTemplate"
    objects: {
      user: Prisma.$UserAccountPayload<ExtArgs>
      transactions: Prisma.$TransactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      name: string
      dateColumn: number
      descriptionColumn: number
      bankAccountColumn: number
      amountColumn: number | null
      creditColumn: number | null
      debitColumn: number | null
      hasSingleAmountColumn: boolean
      dateFormat: string
      excludePatterns: string[]
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["importTemplate"]>
    composites: {}
  }

  type ImportTemplateGetPayload<S extends boolean | null | undefined | ImportTemplateDefaultArgs> = $Result.GetResult<Prisma.$ImportTemplatePayload, S>

  type ImportTemplateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ImportTemplateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ImportTemplateCountAggregateInputType | true
    }

  export interface ImportTemplateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ImportTemplate'], meta: { name: 'ImportTemplate' } }
    /**
     * Find zero or one ImportTemplate that matches the filter.
     * @param {ImportTemplateFindUniqueArgs} args - Arguments to find a ImportTemplate
     * @example
     * // Get one ImportTemplate
     * const importTemplate = await prisma.importTemplate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ImportTemplateFindUniqueArgs>(args: SelectSubset<T, ImportTemplateFindUniqueArgs<ExtArgs>>): Prisma__ImportTemplateClient<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ImportTemplate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ImportTemplateFindUniqueOrThrowArgs} args - Arguments to find a ImportTemplate
     * @example
     * // Get one ImportTemplate
     * const importTemplate = await prisma.importTemplate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ImportTemplateFindUniqueOrThrowArgs>(args: SelectSubset<T, ImportTemplateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ImportTemplateClient<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ImportTemplate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ImportTemplateFindFirstArgs} args - Arguments to find a ImportTemplate
     * @example
     * // Get one ImportTemplate
     * const importTemplate = await prisma.importTemplate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ImportTemplateFindFirstArgs>(args?: SelectSubset<T, ImportTemplateFindFirstArgs<ExtArgs>>): Prisma__ImportTemplateClient<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ImportTemplate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ImportTemplateFindFirstOrThrowArgs} args - Arguments to find a ImportTemplate
     * @example
     * // Get one ImportTemplate
     * const importTemplate = await prisma.importTemplate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ImportTemplateFindFirstOrThrowArgs>(args?: SelectSubset<T, ImportTemplateFindFirstOrThrowArgs<ExtArgs>>): Prisma__ImportTemplateClient<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ImportTemplates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ImportTemplateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ImportTemplates
     * const importTemplates = await prisma.importTemplate.findMany()
     * 
     * // Get first 10 ImportTemplates
     * const importTemplates = await prisma.importTemplate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const importTemplateWithIdOnly = await prisma.importTemplate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ImportTemplateFindManyArgs>(args?: SelectSubset<T, ImportTemplateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ImportTemplate.
     * @param {ImportTemplateCreateArgs} args - Arguments to create a ImportTemplate.
     * @example
     * // Create one ImportTemplate
     * const ImportTemplate = await prisma.importTemplate.create({
     *   data: {
     *     // ... data to create a ImportTemplate
     *   }
     * })
     * 
     */
    create<T extends ImportTemplateCreateArgs>(args: SelectSubset<T, ImportTemplateCreateArgs<ExtArgs>>): Prisma__ImportTemplateClient<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ImportTemplates.
     * @param {ImportTemplateCreateManyArgs} args - Arguments to create many ImportTemplates.
     * @example
     * // Create many ImportTemplates
     * const importTemplate = await prisma.importTemplate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ImportTemplateCreateManyArgs>(args?: SelectSubset<T, ImportTemplateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ImportTemplates and returns the data saved in the database.
     * @param {ImportTemplateCreateManyAndReturnArgs} args - Arguments to create many ImportTemplates.
     * @example
     * // Create many ImportTemplates
     * const importTemplate = await prisma.importTemplate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ImportTemplates and only return the `id`
     * const importTemplateWithIdOnly = await prisma.importTemplate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ImportTemplateCreateManyAndReturnArgs>(args?: SelectSubset<T, ImportTemplateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ImportTemplate.
     * @param {ImportTemplateDeleteArgs} args - Arguments to delete one ImportTemplate.
     * @example
     * // Delete one ImportTemplate
     * const ImportTemplate = await prisma.importTemplate.delete({
     *   where: {
     *     // ... filter to delete one ImportTemplate
     *   }
     * })
     * 
     */
    delete<T extends ImportTemplateDeleteArgs>(args: SelectSubset<T, ImportTemplateDeleteArgs<ExtArgs>>): Prisma__ImportTemplateClient<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ImportTemplate.
     * @param {ImportTemplateUpdateArgs} args - Arguments to update one ImportTemplate.
     * @example
     * // Update one ImportTemplate
     * const importTemplate = await prisma.importTemplate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ImportTemplateUpdateArgs>(args: SelectSubset<T, ImportTemplateUpdateArgs<ExtArgs>>): Prisma__ImportTemplateClient<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ImportTemplates.
     * @param {ImportTemplateDeleteManyArgs} args - Arguments to filter ImportTemplates to delete.
     * @example
     * // Delete a few ImportTemplates
     * const { count } = await prisma.importTemplate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ImportTemplateDeleteManyArgs>(args?: SelectSubset<T, ImportTemplateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ImportTemplates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ImportTemplateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ImportTemplates
     * const importTemplate = await prisma.importTemplate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ImportTemplateUpdateManyArgs>(args: SelectSubset<T, ImportTemplateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ImportTemplates and returns the data updated in the database.
     * @param {ImportTemplateUpdateManyAndReturnArgs} args - Arguments to update many ImportTemplates.
     * @example
     * // Update many ImportTemplates
     * const importTemplate = await prisma.importTemplate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ImportTemplates and only return the `id`
     * const importTemplateWithIdOnly = await prisma.importTemplate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ImportTemplateUpdateManyAndReturnArgs>(args: SelectSubset<T, ImportTemplateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ImportTemplate.
     * @param {ImportTemplateUpsertArgs} args - Arguments to update or create a ImportTemplate.
     * @example
     * // Update or create a ImportTemplate
     * const importTemplate = await prisma.importTemplate.upsert({
     *   create: {
     *     // ... data to create a ImportTemplate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ImportTemplate we want to update
     *   }
     * })
     */
    upsert<T extends ImportTemplateUpsertArgs>(args: SelectSubset<T, ImportTemplateUpsertArgs<ExtArgs>>): Prisma__ImportTemplateClient<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ImportTemplates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ImportTemplateCountArgs} args - Arguments to filter ImportTemplates to count.
     * @example
     * // Count the number of ImportTemplates
     * const count = await prisma.importTemplate.count({
     *   where: {
     *     // ... the filter for the ImportTemplates we want to count
     *   }
     * })
    **/
    count<T extends ImportTemplateCountArgs>(
      args?: Subset<T, ImportTemplateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ImportTemplateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ImportTemplate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ImportTemplateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ImportTemplateAggregateArgs>(args: Subset<T, ImportTemplateAggregateArgs>): Prisma.PrismaPromise<GetImportTemplateAggregateType<T>>

    /**
     * Group by ImportTemplate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ImportTemplateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ImportTemplateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ImportTemplateGroupByArgs['orderBy'] }
        : { orderBy?: ImportTemplateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ImportTemplateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetImportTemplateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ImportTemplate model
   */
  readonly fields: ImportTemplateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ImportTemplate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ImportTemplateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserAccountDefaultArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    transactions<T extends ImportTemplate$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, ImportTemplate$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ImportTemplate model
   */
  interface ImportTemplateFieldRefs {
    readonly id: FieldRef<"ImportTemplate", 'Int'>
    readonly userId: FieldRef<"ImportTemplate", 'Int'>
    readonly name: FieldRef<"ImportTemplate", 'String'>
    readonly dateColumn: FieldRef<"ImportTemplate", 'Int'>
    readonly descriptionColumn: FieldRef<"ImportTemplate", 'Int'>
    readonly bankAccountColumn: FieldRef<"ImportTemplate", 'Int'>
    readonly amountColumn: FieldRef<"ImportTemplate", 'Int'>
    readonly creditColumn: FieldRef<"ImportTemplate", 'Int'>
    readonly debitColumn: FieldRef<"ImportTemplate", 'Int'>
    readonly hasSingleAmountColumn: FieldRef<"ImportTemplate", 'Boolean'>
    readonly dateFormat: FieldRef<"ImportTemplate", 'String'>
    readonly excludePatterns: FieldRef<"ImportTemplate", 'String[]'>
    readonly createdAt: FieldRef<"ImportTemplate", 'DateTime'>
    readonly updatedAt: FieldRef<"ImportTemplate", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ImportTemplate findUnique
   */
  export type ImportTemplateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
    /**
     * Filter, which ImportTemplate to fetch.
     */
    where: ImportTemplateWhereUniqueInput
  }

  /**
   * ImportTemplate findUniqueOrThrow
   */
  export type ImportTemplateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
    /**
     * Filter, which ImportTemplate to fetch.
     */
    where: ImportTemplateWhereUniqueInput
  }

  /**
   * ImportTemplate findFirst
   */
  export type ImportTemplateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
    /**
     * Filter, which ImportTemplate to fetch.
     */
    where?: ImportTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ImportTemplates to fetch.
     */
    orderBy?: ImportTemplateOrderByWithRelationInput | ImportTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ImportTemplates.
     */
    cursor?: ImportTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ImportTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ImportTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ImportTemplates.
     */
    distinct?: ImportTemplateScalarFieldEnum | ImportTemplateScalarFieldEnum[]
  }

  /**
   * ImportTemplate findFirstOrThrow
   */
  export type ImportTemplateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
    /**
     * Filter, which ImportTemplate to fetch.
     */
    where?: ImportTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ImportTemplates to fetch.
     */
    orderBy?: ImportTemplateOrderByWithRelationInput | ImportTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ImportTemplates.
     */
    cursor?: ImportTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ImportTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ImportTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ImportTemplates.
     */
    distinct?: ImportTemplateScalarFieldEnum | ImportTemplateScalarFieldEnum[]
  }

  /**
   * ImportTemplate findMany
   */
  export type ImportTemplateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
    /**
     * Filter, which ImportTemplates to fetch.
     */
    where?: ImportTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ImportTemplates to fetch.
     */
    orderBy?: ImportTemplateOrderByWithRelationInput | ImportTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ImportTemplates.
     */
    cursor?: ImportTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ImportTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ImportTemplates.
     */
    skip?: number
    distinct?: ImportTemplateScalarFieldEnum | ImportTemplateScalarFieldEnum[]
  }

  /**
   * ImportTemplate create
   */
  export type ImportTemplateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
    /**
     * The data needed to create a ImportTemplate.
     */
    data: XOR<ImportTemplateCreateInput, ImportTemplateUncheckedCreateInput>
  }

  /**
   * ImportTemplate createMany
   */
  export type ImportTemplateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ImportTemplates.
     */
    data: ImportTemplateCreateManyInput | ImportTemplateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ImportTemplate createManyAndReturn
   */
  export type ImportTemplateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * The data used to create many ImportTemplates.
     */
    data: ImportTemplateCreateManyInput | ImportTemplateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ImportTemplate update
   */
  export type ImportTemplateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
    /**
     * The data needed to update a ImportTemplate.
     */
    data: XOR<ImportTemplateUpdateInput, ImportTemplateUncheckedUpdateInput>
    /**
     * Choose, which ImportTemplate to update.
     */
    where: ImportTemplateWhereUniqueInput
  }

  /**
   * ImportTemplate updateMany
   */
  export type ImportTemplateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ImportTemplates.
     */
    data: XOR<ImportTemplateUpdateManyMutationInput, ImportTemplateUncheckedUpdateManyInput>
    /**
     * Filter which ImportTemplates to update
     */
    where?: ImportTemplateWhereInput
    /**
     * Limit how many ImportTemplates to update.
     */
    limit?: number
  }

  /**
   * ImportTemplate updateManyAndReturn
   */
  export type ImportTemplateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * The data used to update ImportTemplates.
     */
    data: XOR<ImportTemplateUpdateManyMutationInput, ImportTemplateUncheckedUpdateManyInput>
    /**
     * Filter which ImportTemplates to update
     */
    where?: ImportTemplateWhereInput
    /**
     * Limit how many ImportTemplates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ImportTemplate upsert
   */
  export type ImportTemplateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
    /**
     * The filter to search for the ImportTemplate to update in case it exists.
     */
    where: ImportTemplateWhereUniqueInput
    /**
     * In case the ImportTemplate found by the `where` argument doesn't exist, create a new ImportTemplate with this data.
     */
    create: XOR<ImportTemplateCreateInput, ImportTemplateUncheckedCreateInput>
    /**
     * In case the ImportTemplate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ImportTemplateUpdateInput, ImportTemplateUncheckedUpdateInput>
  }

  /**
   * ImportTemplate delete
   */
  export type ImportTemplateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
    /**
     * Filter which ImportTemplate to delete.
     */
    where: ImportTemplateWhereUniqueInput
  }

  /**
   * ImportTemplate deleteMany
   */
  export type ImportTemplateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ImportTemplates to delete
     */
    where?: ImportTemplateWhereInput
    /**
     * Limit how many ImportTemplates to delete.
     */
    limit?: number
  }

  /**
   * ImportTemplate.transactions
   */
  export type ImportTemplate$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    cursor?: TransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * ImportTemplate without action
   */
  export type ImportTemplateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImportTemplate
     */
    select?: ImportTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ImportTemplate
     */
    omit?: ImportTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ImportTemplateInclude<ExtArgs> | null
  }


  /**
   * Model TransactionMatch
   */

  export type AggregateTransactionMatch = {
    _count: TransactionMatchCountAggregateOutputType | null
    _avg: TransactionMatchAvgAggregateOutputType | null
    _sum: TransactionMatchSumAggregateOutputType | null
    _min: TransactionMatchMinAggregateOutputType | null
    _max: TransactionMatchMaxAggregateOutputType | null
  }

  export type TransactionMatchAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    categoryId: number | null
  }

  export type TransactionMatchSumAggregateOutputType = {
    id: number | null
    userId: number | null
    categoryId: number | null
  }

  export type TransactionMatchMinAggregateOutputType = {
    id: number | null
    userId: number | null
    categoryId: number | null
    words: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionMatchMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    categoryId: number | null
    words: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionMatchCountAggregateOutputType = {
    id: number
    userId: number
    categoryId: number
    words: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TransactionMatchAvgAggregateInputType = {
    id?: true
    userId?: true
    categoryId?: true
  }

  export type TransactionMatchSumAggregateInputType = {
    id?: true
    userId?: true
    categoryId?: true
  }

  export type TransactionMatchMinAggregateInputType = {
    id?: true
    userId?: true
    categoryId?: true
    words?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionMatchMaxAggregateInputType = {
    id?: true
    userId?: true
    categoryId?: true
    words?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionMatchCountAggregateInputType = {
    id?: true
    userId?: true
    categoryId?: true
    words?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TransactionMatchAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransactionMatch to aggregate.
     */
    where?: TransactionMatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionMatches to fetch.
     */
    orderBy?: TransactionMatchOrderByWithRelationInput | TransactionMatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransactionMatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionMatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionMatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TransactionMatches
    **/
    _count?: true | TransactionMatchCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransactionMatchAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransactionMatchSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransactionMatchMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransactionMatchMaxAggregateInputType
  }

  export type GetTransactionMatchAggregateType<T extends TransactionMatchAggregateArgs> = {
        [P in keyof T & keyof AggregateTransactionMatch]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransactionMatch[P]>
      : GetScalarType<T[P], AggregateTransactionMatch[P]>
  }




  export type TransactionMatchGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionMatchWhereInput
    orderBy?: TransactionMatchOrderByWithAggregationInput | TransactionMatchOrderByWithAggregationInput[]
    by: TransactionMatchScalarFieldEnum[] | TransactionMatchScalarFieldEnum
    having?: TransactionMatchScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransactionMatchCountAggregateInputType | true
    _avg?: TransactionMatchAvgAggregateInputType
    _sum?: TransactionMatchSumAggregateInputType
    _min?: TransactionMatchMinAggregateInputType
    _max?: TransactionMatchMaxAggregateInputType
  }

  export type TransactionMatchGroupByOutputType = {
    id: number
    userId: number
    categoryId: number
    words: string
    createdAt: Date
    updatedAt: Date
    _count: TransactionMatchCountAggregateOutputType | null
    _avg: TransactionMatchAvgAggregateOutputType | null
    _sum: TransactionMatchSumAggregateOutputType | null
    _min: TransactionMatchMinAggregateOutputType | null
    _max: TransactionMatchMaxAggregateOutputType | null
  }

  type GetTransactionMatchGroupByPayload<T extends TransactionMatchGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransactionMatchGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransactionMatchGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransactionMatchGroupByOutputType[P]>
            : GetScalarType<T[P], TransactionMatchGroupByOutputType[P]>
        }
      >
    >


  export type TransactionMatchSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    categoryId?: boolean
    words?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    category?: boolean | TransactionCategoryDefaultArgs<ExtArgs>
    transactions?: boolean | TransactionMatch$transactionsArgs<ExtArgs>
    _count?: boolean | TransactionMatchCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transactionMatch"]>

  export type TransactionMatchSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    categoryId?: boolean
    words?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    category?: boolean | TransactionCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transactionMatch"]>

  export type TransactionMatchSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    categoryId?: boolean
    words?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    category?: boolean | TransactionCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transactionMatch"]>

  export type TransactionMatchSelectScalar = {
    id?: boolean
    userId?: boolean
    categoryId?: boolean
    words?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TransactionMatchOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "categoryId" | "words" | "createdAt" | "updatedAt", ExtArgs["result"]["transactionMatch"]>
  export type TransactionMatchInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    category?: boolean | TransactionCategoryDefaultArgs<ExtArgs>
    transactions?: boolean | TransactionMatch$transactionsArgs<ExtArgs>
    _count?: boolean | TransactionMatchCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TransactionMatchIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    category?: boolean | TransactionCategoryDefaultArgs<ExtArgs>
  }
  export type TransactionMatchIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    category?: boolean | TransactionCategoryDefaultArgs<ExtArgs>
  }

  export type $TransactionMatchPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TransactionMatch"
    objects: {
      user: Prisma.$UserAccountPayload<ExtArgs>
      category: Prisma.$TransactionCategoryPayload<ExtArgs>
      transactions: Prisma.$TransactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      categoryId: number
      words: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["transactionMatch"]>
    composites: {}
  }

  type TransactionMatchGetPayload<S extends boolean | null | undefined | TransactionMatchDefaultArgs> = $Result.GetResult<Prisma.$TransactionMatchPayload, S>

  type TransactionMatchCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TransactionMatchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransactionMatchCountAggregateInputType | true
    }

  export interface TransactionMatchDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TransactionMatch'], meta: { name: 'TransactionMatch' } }
    /**
     * Find zero or one TransactionMatch that matches the filter.
     * @param {TransactionMatchFindUniqueArgs} args - Arguments to find a TransactionMatch
     * @example
     * // Get one TransactionMatch
     * const transactionMatch = await prisma.transactionMatch.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransactionMatchFindUniqueArgs>(args: SelectSubset<T, TransactionMatchFindUniqueArgs<ExtArgs>>): Prisma__TransactionMatchClient<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TransactionMatch that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransactionMatchFindUniqueOrThrowArgs} args - Arguments to find a TransactionMatch
     * @example
     * // Get one TransactionMatch
     * const transactionMatch = await prisma.transactionMatch.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransactionMatchFindUniqueOrThrowArgs>(args: SelectSubset<T, TransactionMatchFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransactionMatchClient<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TransactionMatch that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionMatchFindFirstArgs} args - Arguments to find a TransactionMatch
     * @example
     * // Get one TransactionMatch
     * const transactionMatch = await prisma.transactionMatch.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransactionMatchFindFirstArgs>(args?: SelectSubset<T, TransactionMatchFindFirstArgs<ExtArgs>>): Prisma__TransactionMatchClient<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TransactionMatch that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionMatchFindFirstOrThrowArgs} args - Arguments to find a TransactionMatch
     * @example
     * // Get one TransactionMatch
     * const transactionMatch = await prisma.transactionMatch.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransactionMatchFindFirstOrThrowArgs>(args?: SelectSubset<T, TransactionMatchFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransactionMatchClient<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TransactionMatches that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionMatchFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TransactionMatches
     * const transactionMatches = await prisma.transactionMatch.findMany()
     * 
     * // Get first 10 TransactionMatches
     * const transactionMatches = await prisma.transactionMatch.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transactionMatchWithIdOnly = await prisma.transactionMatch.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TransactionMatchFindManyArgs>(args?: SelectSubset<T, TransactionMatchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TransactionMatch.
     * @param {TransactionMatchCreateArgs} args - Arguments to create a TransactionMatch.
     * @example
     * // Create one TransactionMatch
     * const TransactionMatch = await prisma.transactionMatch.create({
     *   data: {
     *     // ... data to create a TransactionMatch
     *   }
     * })
     * 
     */
    create<T extends TransactionMatchCreateArgs>(args: SelectSubset<T, TransactionMatchCreateArgs<ExtArgs>>): Prisma__TransactionMatchClient<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TransactionMatches.
     * @param {TransactionMatchCreateManyArgs} args - Arguments to create many TransactionMatches.
     * @example
     * // Create many TransactionMatches
     * const transactionMatch = await prisma.transactionMatch.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransactionMatchCreateManyArgs>(args?: SelectSubset<T, TransactionMatchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TransactionMatches and returns the data saved in the database.
     * @param {TransactionMatchCreateManyAndReturnArgs} args - Arguments to create many TransactionMatches.
     * @example
     * // Create many TransactionMatches
     * const transactionMatch = await prisma.transactionMatch.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TransactionMatches and only return the `id`
     * const transactionMatchWithIdOnly = await prisma.transactionMatch.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TransactionMatchCreateManyAndReturnArgs>(args?: SelectSubset<T, TransactionMatchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TransactionMatch.
     * @param {TransactionMatchDeleteArgs} args - Arguments to delete one TransactionMatch.
     * @example
     * // Delete one TransactionMatch
     * const TransactionMatch = await prisma.transactionMatch.delete({
     *   where: {
     *     // ... filter to delete one TransactionMatch
     *   }
     * })
     * 
     */
    delete<T extends TransactionMatchDeleteArgs>(args: SelectSubset<T, TransactionMatchDeleteArgs<ExtArgs>>): Prisma__TransactionMatchClient<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TransactionMatch.
     * @param {TransactionMatchUpdateArgs} args - Arguments to update one TransactionMatch.
     * @example
     * // Update one TransactionMatch
     * const transactionMatch = await prisma.transactionMatch.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransactionMatchUpdateArgs>(args: SelectSubset<T, TransactionMatchUpdateArgs<ExtArgs>>): Prisma__TransactionMatchClient<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TransactionMatches.
     * @param {TransactionMatchDeleteManyArgs} args - Arguments to filter TransactionMatches to delete.
     * @example
     * // Delete a few TransactionMatches
     * const { count } = await prisma.transactionMatch.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransactionMatchDeleteManyArgs>(args?: SelectSubset<T, TransactionMatchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransactionMatches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionMatchUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TransactionMatches
     * const transactionMatch = await prisma.transactionMatch.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransactionMatchUpdateManyArgs>(args: SelectSubset<T, TransactionMatchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransactionMatches and returns the data updated in the database.
     * @param {TransactionMatchUpdateManyAndReturnArgs} args - Arguments to update many TransactionMatches.
     * @example
     * // Update many TransactionMatches
     * const transactionMatch = await prisma.transactionMatch.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TransactionMatches and only return the `id`
     * const transactionMatchWithIdOnly = await prisma.transactionMatch.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TransactionMatchUpdateManyAndReturnArgs>(args: SelectSubset<T, TransactionMatchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TransactionMatch.
     * @param {TransactionMatchUpsertArgs} args - Arguments to update or create a TransactionMatch.
     * @example
     * // Update or create a TransactionMatch
     * const transactionMatch = await prisma.transactionMatch.upsert({
     *   create: {
     *     // ... data to create a TransactionMatch
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TransactionMatch we want to update
     *   }
     * })
     */
    upsert<T extends TransactionMatchUpsertArgs>(args: SelectSubset<T, TransactionMatchUpsertArgs<ExtArgs>>): Prisma__TransactionMatchClient<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TransactionMatches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionMatchCountArgs} args - Arguments to filter TransactionMatches to count.
     * @example
     * // Count the number of TransactionMatches
     * const count = await prisma.transactionMatch.count({
     *   where: {
     *     // ... the filter for the TransactionMatches we want to count
     *   }
     * })
    **/
    count<T extends TransactionMatchCountArgs>(
      args?: Subset<T, TransactionMatchCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransactionMatchCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TransactionMatch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionMatchAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransactionMatchAggregateArgs>(args: Subset<T, TransactionMatchAggregateArgs>): Prisma.PrismaPromise<GetTransactionMatchAggregateType<T>>

    /**
     * Group by TransactionMatch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionMatchGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TransactionMatchGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransactionMatchGroupByArgs['orderBy'] }
        : { orderBy?: TransactionMatchGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TransactionMatchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransactionMatchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TransactionMatch model
   */
  readonly fields: TransactionMatchFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TransactionMatch.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransactionMatchClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserAccountDefaultArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    category<T extends TransactionCategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TransactionCategoryDefaultArgs<ExtArgs>>): Prisma__TransactionCategoryClient<$Result.GetResult<Prisma.$TransactionCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    transactions<T extends TransactionMatch$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, TransactionMatch$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TransactionMatch model
   */
  interface TransactionMatchFieldRefs {
    readonly id: FieldRef<"TransactionMatch", 'Int'>
    readonly userId: FieldRef<"TransactionMatch", 'Int'>
    readonly categoryId: FieldRef<"TransactionMatch", 'Int'>
    readonly words: FieldRef<"TransactionMatch", 'String'>
    readonly createdAt: FieldRef<"TransactionMatch", 'DateTime'>
    readonly updatedAt: FieldRef<"TransactionMatch", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TransactionMatch findUnique
   */
  export type TransactionMatchFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    /**
     * Filter, which TransactionMatch to fetch.
     */
    where: TransactionMatchWhereUniqueInput
  }

  /**
   * TransactionMatch findUniqueOrThrow
   */
  export type TransactionMatchFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    /**
     * Filter, which TransactionMatch to fetch.
     */
    where: TransactionMatchWhereUniqueInput
  }

  /**
   * TransactionMatch findFirst
   */
  export type TransactionMatchFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    /**
     * Filter, which TransactionMatch to fetch.
     */
    where?: TransactionMatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionMatches to fetch.
     */
    orderBy?: TransactionMatchOrderByWithRelationInput | TransactionMatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransactionMatches.
     */
    cursor?: TransactionMatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionMatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionMatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransactionMatches.
     */
    distinct?: TransactionMatchScalarFieldEnum | TransactionMatchScalarFieldEnum[]
  }

  /**
   * TransactionMatch findFirstOrThrow
   */
  export type TransactionMatchFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    /**
     * Filter, which TransactionMatch to fetch.
     */
    where?: TransactionMatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionMatches to fetch.
     */
    orderBy?: TransactionMatchOrderByWithRelationInput | TransactionMatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransactionMatches.
     */
    cursor?: TransactionMatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionMatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionMatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransactionMatches.
     */
    distinct?: TransactionMatchScalarFieldEnum | TransactionMatchScalarFieldEnum[]
  }

  /**
   * TransactionMatch findMany
   */
  export type TransactionMatchFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    /**
     * Filter, which TransactionMatches to fetch.
     */
    where?: TransactionMatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransactionMatches to fetch.
     */
    orderBy?: TransactionMatchOrderByWithRelationInput | TransactionMatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TransactionMatches.
     */
    cursor?: TransactionMatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransactionMatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransactionMatches.
     */
    skip?: number
    distinct?: TransactionMatchScalarFieldEnum | TransactionMatchScalarFieldEnum[]
  }

  /**
   * TransactionMatch create
   */
  export type TransactionMatchCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    /**
     * The data needed to create a TransactionMatch.
     */
    data: XOR<TransactionMatchCreateInput, TransactionMatchUncheckedCreateInput>
  }

  /**
   * TransactionMatch createMany
   */
  export type TransactionMatchCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TransactionMatches.
     */
    data: TransactionMatchCreateManyInput | TransactionMatchCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TransactionMatch createManyAndReturn
   */
  export type TransactionMatchCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * The data used to create many TransactionMatches.
     */
    data: TransactionMatchCreateManyInput | TransactionMatchCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TransactionMatch update
   */
  export type TransactionMatchUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    /**
     * The data needed to update a TransactionMatch.
     */
    data: XOR<TransactionMatchUpdateInput, TransactionMatchUncheckedUpdateInput>
    /**
     * Choose, which TransactionMatch to update.
     */
    where: TransactionMatchWhereUniqueInput
  }

  /**
   * TransactionMatch updateMany
   */
  export type TransactionMatchUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TransactionMatches.
     */
    data: XOR<TransactionMatchUpdateManyMutationInput, TransactionMatchUncheckedUpdateManyInput>
    /**
     * Filter which TransactionMatches to update
     */
    where?: TransactionMatchWhereInput
    /**
     * Limit how many TransactionMatches to update.
     */
    limit?: number
  }

  /**
   * TransactionMatch updateManyAndReturn
   */
  export type TransactionMatchUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * The data used to update TransactionMatches.
     */
    data: XOR<TransactionMatchUpdateManyMutationInput, TransactionMatchUncheckedUpdateManyInput>
    /**
     * Filter which TransactionMatches to update
     */
    where?: TransactionMatchWhereInput
    /**
     * Limit how many TransactionMatches to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TransactionMatch upsert
   */
  export type TransactionMatchUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    /**
     * The filter to search for the TransactionMatch to update in case it exists.
     */
    where: TransactionMatchWhereUniqueInput
    /**
     * In case the TransactionMatch found by the `where` argument doesn't exist, create a new TransactionMatch with this data.
     */
    create: XOR<TransactionMatchCreateInput, TransactionMatchUncheckedCreateInput>
    /**
     * In case the TransactionMatch was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransactionMatchUpdateInput, TransactionMatchUncheckedUpdateInput>
  }

  /**
   * TransactionMatch delete
   */
  export type TransactionMatchDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
    /**
     * Filter which TransactionMatch to delete.
     */
    where: TransactionMatchWhereUniqueInput
  }

  /**
   * TransactionMatch deleteMany
   */
  export type TransactionMatchDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransactionMatches to delete
     */
    where?: TransactionMatchWhereInput
    /**
     * Limit how many TransactionMatches to delete.
     */
    limit?: number
  }

  /**
   * TransactionMatch.transactions
   */
  export type TransactionMatch$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    cursor?: TransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * TransactionMatch without action
   */
  export type TransactionMatchDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionMatch
     */
    select?: TransactionMatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TransactionMatch
     */
    omit?: TransactionMatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionMatchInclude<ExtArgs> | null
  }


  /**
   * Model Transaction
   */

  export type AggregateTransaction = {
    _count: TransactionCountAggregateOutputType | null
    _avg: TransactionAvgAggregateOutputType | null
    _sum: TransactionSumAggregateOutputType | null
    _min: TransactionMinAggregateOutputType | null
    _max: TransactionMaxAggregateOutputType | null
  }

  export type TransactionAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    value: Decimal | null
    templateId: number | null
    matchId: number | null
  }

  export type TransactionSumAggregateOutputType = {
    id: number | null
    userId: number | null
    value: Decimal | null
    templateId: number | null
    matchId: number | null
  }

  export type TransactionMinAggregateOutputType = {
    id: number | null
    userId: number | null
    transactionDate: Date | null
    value: Decimal | null
    currency: string | null
    description: string | null
    matchKey: string | null
    bankAccount: string | null
    templateId: number | null
    matchId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    transactionDate: Date | null
    value: Decimal | null
    currency: string | null
    description: string | null
    matchKey: string | null
    bankAccount: string | null
    templateId: number | null
    matchId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TransactionCountAggregateOutputType = {
    id: number
    userId: number
    transactionDate: number
    value: number
    currency: number
    description: number
    matchKey: number
    bankAccount: number
    templateId: number
    matchId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TransactionAvgAggregateInputType = {
    id?: true
    userId?: true
    value?: true
    templateId?: true
    matchId?: true
  }

  export type TransactionSumAggregateInputType = {
    id?: true
    userId?: true
    value?: true
    templateId?: true
    matchId?: true
  }

  export type TransactionMinAggregateInputType = {
    id?: true
    userId?: true
    transactionDate?: true
    value?: true
    currency?: true
    description?: true
    matchKey?: true
    bankAccount?: true
    templateId?: true
    matchId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionMaxAggregateInputType = {
    id?: true
    userId?: true
    transactionDate?: true
    value?: true
    currency?: true
    description?: true
    matchKey?: true
    bankAccount?: true
    templateId?: true
    matchId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TransactionCountAggregateInputType = {
    id?: true
    userId?: true
    transactionDate?: true
    value?: true
    currency?: true
    description?: true
    matchKey?: true
    bankAccount?: true
    templateId?: true
    matchId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transaction to aggregate.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Transactions
    **/
    _count?: true | TransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransactionMaxAggregateInputType
  }

  export type GetTransactionAggregateType<T extends TransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransaction[P]>
      : GetScalarType<T[P], AggregateTransaction[P]>
  }




  export type TransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithAggregationInput | TransactionOrderByWithAggregationInput[]
    by: TransactionScalarFieldEnum[] | TransactionScalarFieldEnum
    having?: TransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransactionCountAggregateInputType | true
    _avg?: TransactionAvgAggregateInputType
    _sum?: TransactionSumAggregateInputType
    _min?: TransactionMinAggregateInputType
    _max?: TransactionMaxAggregateInputType
  }

  export type TransactionGroupByOutputType = {
    id: number
    userId: number
    transactionDate: Date
    value: Decimal
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    templateId: number
    matchId: number
    createdAt: Date
    updatedAt: Date
    _count: TransactionCountAggregateOutputType | null
    _avg: TransactionAvgAggregateOutputType | null
    _sum: TransactionSumAggregateOutputType | null
    _min: TransactionMinAggregateOutputType | null
    _max: TransactionMaxAggregateOutputType | null
  }

  type GetTransactionGroupByPayload<T extends TransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransactionGroupByOutputType[P]>
            : GetScalarType<T[P], TransactionGroupByOutputType[P]>
        }
      >
    >


  export type TransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    transactionDate?: boolean
    value?: boolean
    currency?: boolean
    description?: boolean
    matchKey?: boolean
    bankAccount?: boolean
    templateId?: boolean
    matchId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    template?: boolean | ImportTemplateDefaultArgs<ExtArgs>
    match?: boolean | TransactionMatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    transactionDate?: boolean
    value?: boolean
    currency?: boolean
    description?: boolean
    matchKey?: boolean
    bankAccount?: boolean
    templateId?: boolean
    matchId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    template?: boolean | ImportTemplateDefaultArgs<ExtArgs>
    match?: boolean | TransactionMatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    transactionDate?: boolean
    value?: boolean
    currency?: boolean
    description?: boolean
    matchKey?: boolean
    bankAccount?: boolean
    templateId?: boolean
    matchId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    template?: boolean | ImportTemplateDefaultArgs<ExtArgs>
    match?: boolean | TransactionMatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction"]>

  export type TransactionSelectScalar = {
    id?: boolean
    userId?: boolean
    transactionDate?: boolean
    value?: boolean
    currency?: boolean
    description?: boolean
    matchKey?: boolean
    bankAccount?: boolean
    templateId?: boolean
    matchId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "transactionDate" | "value" | "currency" | "description" | "matchKey" | "bankAccount" | "templateId" | "matchId" | "createdAt" | "updatedAt", ExtArgs["result"]["transaction"]>
  export type TransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    template?: boolean | ImportTemplateDefaultArgs<ExtArgs>
    match?: boolean | TransactionMatchDefaultArgs<ExtArgs>
  }
  export type TransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    template?: boolean | ImportTemplateDefaultArgs<ExtArgs>
    match?: boolean | TransactionMatchDefaultArgs<ExtArgs>
  }
  export type TransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserAccountDefaultArgs<ExtArgs>
    template?: boolean | ImportTemplateDefaultArgs<ExtArgs>
    match?: boolean | TransactionMatchDefaultArgs<ExtArgs>
  }

  export type $TransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Transaction"
    objects: {
      user: Prisma.$UserAccountPayload<ExtArgs>
      template: Prisma.$ImportTemplatePayload<ExtArgs>
      match: Prisma.$TransactionMatchPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      transactionDate: Date
      value: Prisma.Decimal
      currency: string
      description: string
      matchKey: string
      bankAccount: string
      templateId: number
      matchId: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["transaction"]>
    composites: {}
  }

  type TransactionGetPayload<S extends boolean | null | undefined | TransactionDefaultArgs> = $Result.GetResult<Prisma.$TransactionPayload, S>

  type TransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransactionCountAggregateInputType | true
    }

  export interface TransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Transaction'], meta: { name: 'Transaction' } }
    /**
     * Find zero or one Transaction that matches the filter.
     * @param {TransactionFindUniqueArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransactionFindUniqueArgs>(args: SelectSubset<T, TransactionFindUniqueArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Transaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransactionFindUniqueOrThrowArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, TransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindFirstArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransactionFindFirstArgs>(args?: SelectSubset<T, TransactionFindFirstArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindFirstOrThrowArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, TransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Transactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Transactions
     * const transactions = await prisma.transaction.findMany()
     * 
     * // Get first 10 Transactions
     * const transactions = await prisma.transaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transactionWithIdOnly = await prisma.transaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TransactionFindManyArgs>(args?: SelectSubset<T, TransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Transaction.
     * @param {TransactionCreateArgs} args - Arguments to create a Transaction.
     * @example
     * // Create one Transaction
     * const Transaction = await prisma.transaction.create({
     *   data: {
     *     // ... data to create a Transaction
     *   }
     * })
     * 
     */
    create<T extends TransactionCreateArgs>(args: SelectSubset<T, TransactionCreateArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Transactions.
     * @param {TransactionCreateManyArgs} args - Arguments to create many Transactions.
     * @example
     * // Create many Transactions
     * const transaction = await prisma.transaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransactionCreateManyArgs>(args?: SelectSubset<T, TransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Transactions and returns the data saved in the database.
     * @param {TransactionCreateManyAndReturnArgs} args - Arguments to create many Transactions.
     * @example
     * // Create many Transactions
     * const transaction = await prisma.transaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Transactions and only return the `id`
     * const transactionWithIdOnly = await prisma.transaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, TransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Transaction.
     * @param {TransactionDeleteArgs} args - Arguments to delete one Transaction.
     * @example
     * // Delete one Transaction
     * const Transaction = await prisma.transaction.delete({
     *   where: {
     *     // ... filter to delete one Transaction
     *   }
     * })
     * 
     */
    delete<T extends TransactionDeleteArgs>(args: SelectSubset<T, TransactionDeleteArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Transaction.
     * @param {TransactionUpdateArgs} args - Arguments to update one Transaction.
     * @example
     * // Update one Transaction
     * const transaction = await prisma.transaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransactionUpdateArgs>(args: SelectSubset<T, TransactionUpdateArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Transactions.
     * @param {TransactionDeleteManyArgs} args - Arguments to filter Transactions to delete.
     * @example
     * // Delete a few Transactions
     * const { count } = await prisma.transaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransactionDeleteManyArgs>(args?: SelectSubset<T, TransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Transactions
     * const transaction = await prisma.transaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransactionUpdateManyArgs>(args: SelectSubset<T, TransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transactions and returns the data updated in the database.
     * @param {TransactionUpdateManyAndReturnArgs} args - Arguments to update many Transactions.
     * @example
     * // Update many Transactions
     * const transaction = await prisma.transaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Transactions and only return the `id`
     * const transactionWithIdOnly = await prisma.transaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, TransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Transaction.
     * @param {TransactionUpsertArgs} args - Arguments to update or create a Transaction.
     * @example
     * // Update or create a Transaction
     * const transaction = await prisma.transaction.upsert({
     *   create: {
     *     // ... data to create a Transaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Transaction we want to update
     *   }
     * })
     */
    upsert<T extends TransactionUpsertArgs>(args: SelectSubset<T, TransactionUpsertArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCountArgs} args - Arguments to filter Transactions to count.
     * @example
     * // Count the number of Transactions
     * const count = await prisma.transaction.count({
     *   where: {
     *     // ... the filter for the Transactions we want to count
     *   }
     * })
    **/
    count<T extends TransactionCountArgs>(
      args?: Subset<T, TransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Transaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransactionAggregateArgs>(args: Subset<T, TransactionAggregateArgs>): Prisma.PrismaPromise<GetTransactionAggregateType<T>>

    /**
     * Group by Transaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransactionGroupByArgs['orderBy'] }
        : { orderBy?: TransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Transaction model
   */
  readonly fields: TransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Transaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserAccountDefaultArgs<ExtArgs>>): Prisma__UserAccountClient<$Result.GetResult<Prisma.$UserAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    template<T extends ImportTemplateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ImportTemplateDefaultArgs<ExtArgs>>): Prisma__ImportTemplateClient<$Result.GetResult<Prisma.$ImportTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    match<T extends TransactionMatchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TransactionMatchDefaultArgs<ExtArgs>>): Prisma__TransactionMatchClient<$Result.GetResult<Prisma.$TransactionMatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Transaction model
   */
  interface TransactionFieldRefs {
    readonly id: FieldRef<"Transaction", 'Int'>
    readonly userId: FieldRef<"Transaction", 'Int'>
    readonly transactionDate: FieldRef<"Transaction", 'DateTime'>
    readonly value: FieldRef<"Transaction", 'Decimal'>
    readonly currency: FieldRef<"Transaction", 'String'>
    readonly description: FieldRef<"Transaction", 'String'>
    readonly matchKey: FieldRef<"Transaction", 'String'>
    readonly bankAccount: FieldRef<"Transaction", 'String'>
    readonly templateId: FieldRef<"Transaction", 'Int'>
    readonly matchId: FieldRef<"Transaction", 'Int'>
    readonly createdAt: FieldRef<"Transaction", 'DateTime'>
    readonly updatedAt: FieldRef<"Transaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Transaction findUnique
   */
  export type TransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction findUniqueOrThrow
   */
  export type TransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction findFirst
   */
  export type TransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transactions.
     */
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction findFirstOrThrow
   */
  export type TransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transactions.
     */
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction findMany
   */
  export type TransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transactions to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction create
   */
  export type TransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a Transaction.
     */
    data: XOR<TransactionCreateInput, TransactionUncheckedCreateInput>
  }

  /**
   * Transaction createMany
   */
  export type TransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Transactions.
     */
    data: TransactionCreateManyInput | TransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Transaction createManyAndReturn
   */
  export type TransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * The data used to create many Transactions.
     */
    data: TransactionCreateManyInput | TransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Transaction update
   */
  export type TransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a Transaction.
     */
    data: XOR<TransactionUpdateInput, TransactionUncheckedUpdateInput>
    /**
     * Choose, which Transaction to update.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction updateMany
   */
  export type TransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Transactions.
     */
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyInput>
    /**
     * Filter which Transactions to update
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to update.
     */
    limit?: number
  }

  /**
   * Transaction updateManyAndReturn
   */
  export type TransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * The data used to update Transactions.
     */
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyInput>
    /**
     * Filter which Transactions to update
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Transaction upsert
   */
  export type TransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the Transaction to update in case it exists.
     */
    where: TransactionWhereUniqueInput
    /**
     * In case the Transaction found by the `where` argument doesn't exist, create a new Transaction with this data.
     */
    create: XOR<TransactionCreateInput, TransactionUncheckedCreateInput>
    /**
     * In case the Transaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransactionUpdateInput, TransactionUncheckedUpdateInput>
  }

  /**
   * Transaction delete
   */
  export type TransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter which Transaction to delete.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction deleteMany
   */
  export type TransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transactions to delete
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to delete.
     */
    limit?: number
  }

  /**
   * Transaction without action
   */
  export type TransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserAccountScalarFieldEnum: {
    id: 'id',
    firstName: 'firstName',
    lastName: 'lastName',
    email: 'email',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserAccountScalarFieldEnum = (typeof UserAccountScalarFieldEnum)[keyof typeof UserAccountScalarFieldEnum]


  export const TransactionGroupScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    name: 'name',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TransactionGroupScalarFieldEnum = (typeof TransactionGroupScalarFieldEnum)[keyof typeof TransactionGroupScalarFieldEnum]


  export const TransactionCategoryScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    name: 'name',
    groupId: 'groupId',
    type: 'type',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TransactionCategoryScalarFieldEnum = (typeof TransactionCategoryScalarFieldEnum)[keyof typeof TransactionCategoryScalarFieldEnum]


  export const ImportTemplateScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    name: 'name',
    dateColumn: 'dateColumn',
    descriptionColumn: 'descriptionColumn',
    bankAccountColumn: 'bankAccountColumn',
    amountColumn: 'amountColumn',
    creditColumn: 'creditColumn',
    debitColumn: 'debitColumn',
    hasSingleAmountColumn: 'hasSingleAmountColumn',
    dateFormat: 'dateFormat',
    excludePatterns: 'excludePatterns',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ImportTemplateScalarFieldEnum = (typeof ImportTemplateScalarFieldEnum)[keyof typeof ImportTemplateScalarFieldEnum]


  export const TransactionMatchScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    categoryId: 'categoryId',
    words: 'words',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TransactionMatchScalarFieldEnum = (typeof TransactionMatchScalarFieldEnum)[keyof typeof TransactionMatchScalarFieldEnum]


  export const TransactionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    transactionDate: 'transactionDate',
    value: 'value',
    currency: 'currency',
    description: 'description',
    matchKey: 'matchKey',
    bankAccount: 'bankAccount',
    templateId: 'templateId',
    matchId: 'matchId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TransactionScalarFieldEnum = (typeof TransactionScalarFieldEnum)[keyof typeof TransactionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserAccountWhereInput = {
    AND?: UserAccountWhereInput | UserAccountWhereInput[]
    OR?: UserAccountWhereInput[]
    NOT?: UserAccountWhereInput | UserAccountWhereInput[]
    id?: IntFilter<"UserAccount"> | number
    firstName?: StringFilter<"UserAccount"> | string
    lastName?: StringFilter<"UserAccount"> | string
    email?: StringFilter<"UserAccount"> | string
    createdAt?: DateTimeFilter<"UserAccount"> | Date | string
    updatedAt?: DateTimeFilter<"UserAccount"> | Date | string
    transactionGroups?: TransactionGroupListRelationFilter
    transactionCategories?: TransactionCategoryListRelationFilter
    importTemplates?: ImportTemplateListRelationFilter
    transactionMatches?: TransactionMatchListRelationFilter
    transactions?: TransactionListRelationFilter
  }

  export type UserAccountOrderByWithRelationInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    transactionGroups?: TransactionGroupOrderByRelationAggregateInput
    transactionCategories?: TransactionCategoryOrderByRelationAggregateInput
    importTemplates?: ImportTemplateOrderByRelationAggregateInput
    transactionMatches?: TransactionMatchOrderByRelationAggregateInput
    transactions?: TransactionOrderByRelationAggregateInput
  }

  export type UserAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: UserAccountWhereInput | UserAccountWhereInput[]
    OR?: UserAccountWhereInput[]
    NOT?: UserAccountWhereInput | UserAccountWhereInput[]
    firstName?: StringFilter<"UserAccount"> | string
    lastName?: StringFilter<"UserAccount"> | string
    email?: StringFilter<"UserAccount"> | string
    createdAt?: DateTimeFilter<"UserAccount"> | Date | string
    updatedAt?: DateTimeFilter<"UserAccount"> | Date | string
    transactionGroups?: TransactionGroupListRelationFilter
    transactionCategories?: TransactionCategoryListRelationFilter
    importTemplates?: ImportTemplateListRelationFilter
    transactionMatches?: TransactionMatchListRelationFilter
    transactions?: TransactionListRelationFilter
  }, "id">

  export type UserAccountOrderByWithAggregationInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserAccountCountOrderByAggregateInput
    _avg?: UserAccountAvgOrderByAggregateInput
    _max?: UserAccountMaxOrderByAggregateInput
    _min?: UserAccountMinOrderByAggregateInput
    _sum?: UserAccountSumOrderByAggregateInput
  }

  export type UserAccountScalarWhereWithAggregatesInput = {
    AND?: UserAccountScalarWhereWithAggregatesInput | UserAccountScalarWhereWithAggregatesInput[]
    OR?: UserAccountScalarWhereWithAggregatesInput[]
    NOT?: UserAccountScalarWhereWithAggregatesInput | UserAccountScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"UserAccount"> | number
    firstName?: StringWithAggregatesFilter<"UserAccount"> | string
    lastName?: StringWithAggregatesFilter<"UserAccount"> | string
    email?: StringWithAggregatesFilter<"UserAccount"> | string
    createdAt?: DateTimeWithAggregatesFilter<"UserAccount"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"UserAccount"> | Date | string
  }

  export type TransactionGroupWhereInput = {
    AND?: TransactionGroupWhereInput | TransactionGroupWhereInput[]
    OR?: TransactionGroupWhereInput[]
    NOT?: TransactionGroupWhereInput | TransactionGroupWhereInput[]
    id?: IntFilter<"TransactionGroup"> | number
    userId?: IntFilter<"TransactionGroup"> | number
    name?: StringFilter<"TransactionGroup"> | string
    createdAt?: DateTimeFilter<"TransactionGroup"> | Date | string
    updatedAt?: DateTimeFilter<"TransactionGroup"> | Date | string
    user?: XOR<UserAccountScalarRelationFilter, UserAccountWhereInput>
    categories?: TransactionCategoryListRelationFilter
  }

  export type TransactionGroupOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserAccountOrderByWithRelationInput
    categories?: TransactionCategoryOrderByRelationAggregateInput
  }

  export type TransactionGroupWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    userId_name?: TransactionGroupUserIdNameCompoundUniqueInput
    AND?: TransactionGroupWhereInput | TransactionGroupWhereInput[]
    OR?: TransactionGroupWhereInput[]
    NOT?: TransactionGroupWhereInput | TransactionGroupWhereInput[]
    userId?: IntFilter<"TransactionGroup"> | number
    name?: StringFilter<"TransactionGroup"> | string
    createdAt?: DateTimeFilter<"TransactionGroup"> | Date | string
    updatedAt?: DateTimeFilter<"TransactionGroup"> | Date | string
    user?: XOR<UserAccountScalarRelationFilter, UserAccountWhereInput>
    categories?: TransactionCategoryListRelationFilter
  }, "id" | "userId_name">

  export type TransactionGroupOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TransactionGroupCountOrderByAggregateInput
    _avg?: TransactionGroupAvgOrderByAggregateInput
    _max?: TransactionGroupMaxOrderByAggregateInput
    _min?: TransactionGroupMinOrderByAggregateInput
    _sum?: TransactionGroupSumOrderByAggregateInput
  }

  export type TransactionGroupScalarWhereWithAggregatesInput = {
    AND?: TransactionGroupScalarWhereWithAggregatesInput | TransactionGroupScalarWhereWithAggregatesInput[]
    OR?: TransactionGroupScalarWhereWithAggregatesInput[]
    NOT?: TransactionGroupScalarWhereWithAggregatesInput | TransactionGroupScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TransactionGroup"> | number
    userId?: IntWithAggregatesFilter<"TransactionGroup"> | number
    name?: StringWithAggregatesFilter<"TransactionGroup"> | string
    createdAt?: DateTimeWithAggregatesFilter<"TransactionGroup"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TransactionGroup"> | Date | string
  }

  export type TransactionCategoryWhereInput = {
    AND?: TransactionCategoryWhereInput | TransactionCategoryWhereInput[]
    OR?: TransactionCategoryWhereInput[]
    NOT?: TransactionCategoryWhereInput | TransactionCategoryWhereInput[]
    id?: IntFilter<"TransactionCategory"> | number
    userId?: IntFilter<"TransactionCategory"> | number
    name?: StringFilter<"TransactionCategory"> | string
    groupId?: IntFilter<"TransactionCategory"> | number
    type?: StringFilter<"TransactionCategory"> | string
    createdAt?: DateTimeFilter<"TransactionCategory"> | Date | string
    updatedAt?: DateTimeFilter<"TransactionCategory"> | Date | string
    user?: XOR<UserAccountScalarRelationFilter, UserAccountWhereInput>
    group?: XOR<TransactionGroupScalarRelationFilter, TransactionGroupWhereInput>
    matches?: TransactionMatchListRelationFilter
  }

  export type TransactionCategoryOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    groupId?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserAccountOrderByWithRelationInput
    group?: TransactionGroupOrderByWithRelationInput
    matches?: TransactionMatchOrderByRelationAggregateInput
  }

  export type TransactionCategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    userId_groupId_name?: TransactionCategoryUserIdGroupIdNameCompoundUniqueInput
    AND?: TransactionCategoryWhereInput | TransactionCategoryWhereInput[]
    OR?: TransactionCategoryWhereInput[]
    NOT?: TransactionCategoryWhereInput | TransactionCategoryWhereInput[]
    userId?: IntFilter<"TransactionCategory"> | number
    name?: StringFilter<"TransactionCategory"> | string
    groupId?: IntFilter<"TransactionCategory"> | number
    type?: StringFilter<"TransactionCategory"> | string
    createdAt?: DateTimeFilter<"TransactionCategory"> | Date | string
    updatedAt?: DateTimeFilter<"TransactionCategory"> | Date | string
    user?: XOR<UserAccountScalarRelationFilter, UserAccountWhereInput>
    group?: XOR<TransactionGroupScalarRelationFilter, TransactionGroupWhereInput>
    matches?: TransactionMatchListRelationFilter
  }, "id" | "userId_groupId_name">

  export type TransactionCategoryOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    groupId?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TransactionCategoryCountOrderByAggregateInput
    _avg?: TransactionCategoryAvgOrderByAggregateInput
    _max?: TransactionCategoryMaxOrderByAggregateInput
    _min?: TransactionCategoryMinOrderByAggregateInput
    _sum?: TransactionCategorySumOrderByAggregateInput
  }

  export type TransactionCategoryScalarWhereWithAggregatesInput = {
    AND?: TransactionCategoryScalarWhereWithAggregatesInput | TransactionCategoryScalarWhereWithAggregatesInput[]
    OR?: TransactionCategoryScalarWhereWithAggregatesInput[]
    NOT?: TransactionCategoryScalarWhereWithAggregatesInput | TransactionCategoryScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TransactionCategory"> | number
    userId?: IntWithAggregatesFilter<"TransactionCategory"> | number
    name?: StringWithAggregatesFilter<"TransactionCategory"> | string
    groupId?: IntWithAggregatesFilter<"TransactionCategory"> | number
    type?: StringWithAggregatesFilter<"TransactionCategory"> | string
    createdAt?: DateTimeWithAggregatesFilter<"TransactionCategory"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TransactionCategory"> | Date | string
  }

  export type ImportTemplateWhereInput = {
    AND?: ImportTemplateWhereInput | ImportTemplateWhereInput[]
    OR?: ImportTemplateWhereInput[]
    NOT?: ImportTemplateWhereInput | ImportTemplateWhereInput[]
    id?: IntFilter<"ImportTemplate"> | number
    userId?: IntFilter<"ImportTemplate"> | number
    name?: StringFilter<"ImportTemplate"> | string
    dateColumn?: IntFilter<"ImportTemplate"> | number
    descriptionColumn?: IntFilter<"ImportTemplate"> | number
    bankAccountColumn?: IntFilter<"ImportTemplate"> | number
    amountColumn?: IntNullableFilter<"ImportTemplate"> | number | null
    creditColumn?: IntNullableFilter<"ImportTemplate"> | number | null
    debitColumn?: IntNullableFilter<"ImportTemplate"> | number | null
    hasSingleAmountColumn?: BoolFilter<"ImportTemplate"> | boolean
    dateFormat?: StringFilter<"ImportTemplate"> | string
    excludePatterns?: StringNullableListFilter<"ImportTemplate">
    createdAt?: DateTimeFilter<"ImportTemplate"> | Date | string
    updatedAt?: DateTimeFilter<"ImportTemplate"> | Date | string
    user?: XOR<UserAccountScalarRelationFilter, UserAccountWhereInput>
    transactions?: TransactionListRelationFilter
  }

  export type ImportTemplateOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    dateColumn?: SortOrder
    descriptionColumn?: SortOrder
    bankAccountColumn?: SortOrder
    amountColumn?: SortOrderInput | SortOrder
    creditColumn?: SortOrderInput | SortOrder
    debitColumn?: SortOrderInput | SortOrder
    hasSingleAmountColumn?: SortOrder
    dateFormat?: SortOrder
    excludePatterns?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserAccountOrderByWithRelationInput
    transactions?: TransactionOrderByRelationAggregateInput
  }

  export type ImportTemplateWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    userId_name?: ImportTemplateUserIdNameCompoundUniqueInput
    AND?: ImportTemplateWhereInput | ImportTemplateWhereInput[]
    OR?: ImportTemplateWhereInput[]
    NOT?: ImportTemplateWhereInput | ImportTemplateWhereInput[]
    userId?: IntFilter<"ImportTemplate"> | number
    name?: StringFilter<"ImportTemplate"> | string
    dateColumn?: IntFilter<"ImportTemplate"> | number
    descriptionColumn?: IntFilter<"ImportTemplate"> | number
    bankAccountColumn?: IntFilter<"ImportTemplate"> | number
    amountColumn?: IntNullableFilter<"ImportTemplate"> | number | null
    creditColumn?: IntNullableFilter<"ImportTemplate"> | number | null
    debitColumn?: IntNullableFilter<"ImportTemplate"> | number | null
    hasSingleAmountColumn?: BoolFilter<"ImportTemplate"> | boolean
    dateFormat?: StringFilter<"ImportTemplate"> | string
    excludePatterns?: StringNullableListFilter<"ImportTemplate">
    createdAt?: DateTimeFilter<"ImportTemplate"> | Date | string
    updatedAt?: DateTimeFilter<"ImportTemplate"> | Date | string
    user?: XOR<UserAccountScalarRelationFilter, UserAccountWhereInput>
    transactions?: TransactionListRelationFilter
  }, "id" | "userId_name">

  export type ImportTemplateOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    dateColumn?: SortOrder
    descriptionColumn?: SortOrder
    bankAccountColumn?: SortOrder
    amountColumn?: SortOrderInput | SortOrder
    creditColumn?: SortOrderInput | SortOrder
    debitColumn?: SortOrderInput | SortOrder
    hasSingleAmountColumn?: SortOrder
    dateFormat?: SortOrder
    excludePatterns?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ImportTemplateCountOrderByAggregateInput
    _avg?: ImportTemplateAvgOrderByAggregateInput
    _max?: ImportTemplateMaxOrderByAggregateInput
    _min?: ImportTemplateMinOrderByAggregateInput
    _sum?: ImportTemplateSumOrderByAggregateInput
  }

  export type ImportTemplateScalarWhereWithAggregatesInput = {
    AND?: ImportTemplateScalarWhereWithAggregatesInput | ImportTemplateScalarWhereWithAggregatesInput[]
    OR?: ImportTemplateScalarWhereWithAggregatesInput[]
    NOT?: ImportTemplateScalarWhereWithAggregatesInput | ImportTemplateScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ImportTemplate"> | number
    userId?: IntWithAggregatesFilter<"ImportTemplate"> | number
    name?: StringWithAggregatesFilter<"ImportTemplate"> | string
    dateColumn?: IntWithAggregatesFilter<"ImportTemplate"> | number
    descriptionColumn?: IntWithAggregatesFilter<"ImportTemplate"> | number
    bankAccountColumn?: IntWithAggregatesFilter<"ImportTemplate"> | number
    amountColumn?: IntNullableWithAggregatesFilter<"ImportTemplate"> | number | null
    creditColumn?: IntNullableWithAggregatesFilter<"ImportTemplate"> | number | null
    debitColumn?: IntNullableWithAggregatesFilter<"ImportTemplate"> | number | null
    hasSingleAmountColumn?: BoolWithAggregatesFilter<"ImportTemplate"> | boolean
    dateFormat?: StringWithAggregatesFilter<"ImportTemplate"> | string
    excludePatterns?: StringNullableListFilter<"ImportTemplate">
    createdAt?: DateTimeWithAggregatesFilter<"ImportTemplate"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ImportTemplate"> | Date | string
  }

  export type TransactionMatchWhereInput = {
    AND?: TransactionMatchWhereInput | TransactionMatchWhereInput[]
    OR?: TransactionMatchWhereInput[]
    NOT?: TransactionMatchWhereInput | TransactionMatchWhereInput[]
    id?: IntFilter<"TransactionMatch"> | number
    userId?: IntFilter<"TransactionMatch"> | number
    categoryId?: IntFilter<"TransactionMatch"> | number
    words?: StringFilter<"TransactionMatch"> | string
    createdAt?: DateTimeFilter<"TransactionMatch"> | Date | string
    updatedAt?: DateTimeFilter<"TransactionMatch"> | Date | string
    user?: XOR<UserAccountScalarRelationFilter, UserAccountWhereInput>
    category?: XOR<TransactionCategoryScalarRelationFilter, TransactionCategoryWhereInput>
    transactions?: TransactionListRelationFilter
  }

  export type TransactionMatchOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    categoryId?: SortOrder
    words?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserAccountOrderByWithRelationInput
    category?: TransactionCategoryOrderByWithRelationInput
    transactions?: TransactionOrderByRelationAggregateInput
  }

  export type TransactionMatchWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    userId_categoryId_words?: TransactionMatchUserIdCategoryIdWordsCompoundUniqueInput
    AND?: TransactionMatchWhereInput | TransactionMatchWhereInput[]
    OR?: TransactionMatchWhereInput[]
    NOT?: TransactionMatchWhereInput | TransactionMatchWhereInput[]
    userId?: IntFilter<"TransactionMatch"> | number
    categoryId?: IntFilter<"TransactionMatch"> | number
    words?: StringFilter<"TransactionMatch"> | string
    createdAt?: DateTimeFilter<"TransactionMatch"> | Date | string
    updatedAt?: DateTimeFilter<"TransactionMatch"> | Date | string
    user?: XOR<UserAccountScalarRelationFilter, UserAccountWhereInput>
    category?: XOR<TransactionCategoryScalarRelationFilter, TransactionCategoryWhereInput>
    transactions?: TransactionListRelationFilter
  }, "id" | "userId_categoryId_words">

  export type TransactionMatchOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    categoryId?: SortOrder
    words?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TransactionMatchCountOrderByAggregateInput
    _avg?: TransactionMatchAvgOrderByAggregateInput
    _max?: TransactionMatchMaxOrderByAggregateInput
    _min?: TransactionMatchMinOrderByAggregateInput
    _sum?: TransactionMatchSumOrderByAggregateInput
  }

  export type TransactionMatchScalarWhereWithAggregatesInput = {
    AND?: TransactionMatchScalarWhereWithAggregatesInput | TransactionMatchScalarWhereWithAggregatesInput[]
    OR?: TransactionMatchScalarWhereWithAggregatesInput[]
    NOT?: TransactionMatchScalarWhereWithAggregatesInput | TransactionMatchScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TransactionMatch"> | number
    userId?: IntWithAggregatesFilter<"TransactionMatch"> | number
    categoryId?: IntWithAggregatesFilter<"TransactionMatch"> | number
    words?: StringWithAggregatesFilter<"TransactionMatch"> | string
    createdAt?: DateTimeWithAggregatesFilter<"TransactionMatch"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TransactionMatch"> | Date | string
  }

  export type TransactionWhereInput = {
    AND?: TransactionWhereInput | TransactionWhereInput[]
    OR?: TransactionWhereInput[]
    NOT?: TransactionWhereInput | TransactionWhereInput[]
    id?: IntFilter<"Transaction"> | number
    userId?: IntFilter<"Transaction"> | number
    transactionDate?: DateTimeFilter<"Transaction"> | Date | string
    value?: DecimalFilter<"Transaction"> | Decimal | DecimalJsLike | number | string
    currency?: StringFilter<"Transaction"> | string
    description?: StringFilter<"Transaction"> | string
    matchKey?: StringFilter<"Transaction"> | string
    bankAccount?: StringFilter<"Transaction"> | string
    templateId?: IntFilter<"Transaction"> | number
    matchId?: IntFilter<"Transaction"> | number
    createdAt?: DateTimeFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeFilter<"Transaction"> | Date | string
    user?: XOR<UserAccountScalarRelationFilter, UserAccountWhereInput>
    template?: XOR<ImportTemplateScalarRelationFilter, ImportTemplateWhereInput>
    match?: XOR<TransactionMatchScalarRelationFilter, TransactionMatchWhereInput>
  }

  export type TransactionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    transactionDate?: SortOrder
    value?: SortOrder
    currency?: SortOrder
    description?: SortOrder
    matchKey?: SortOrder
    bankAccount?: SortOrder
    templateId?: SortOrder
    matchId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserAccountOrderByWithRelationInput
    template?: ImportTemplateOrderByWithRelationInput
    match?: TransactionMatchOrderByWithRelationInput
  }

  export type TransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TransactionWhereInput | TransactionWhereInput[]
    OR?: TransactionWhereInput[]
    NOT?: TransactionWhereInput | TransactionWhereInput[]
    userId?: IntFilter<"Transaction"> | number
    transactionDate?: DateTimeFilter<"Transaction"> | Date | string
    value?: DecimalFilter<"Transaction"> | Decimal | DecimalJsLike | number | string
    currency?: StringFilter<"Transaction"> | string
    description?: StringFilter<"Transaction"> | string
    matchKey?: StringFilter<"Transaction"> | string
    bankAccount?: StringFilter<"Transaction"> | string
    templateId?: IntFilter<"Transaction"> | number
    matchId?: IntFilter<"Transaction"> | number
    createdAt?: DateTimeFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeFilter<"Transaction"> | Date | string
    user?: XOR<UserAccountScalarRelationFilter, UserAccountWhereInput>
    template?: XOR<ImportTemplateScalarRelationFilter, ImportTemplateWhereInput>
    match?: XOR<TransactionMatchScalarRelationFilter, TransactionMatchWhereInput>
  }, "id">

  export type TransactionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    transactionDate?: SortOrder
    value?: SortOrder
    currency?: SortOrder
    description?: SortOrder
    matchKey?: SortOrder
    bankAccount?: SortOrder
    templateId?: SortOrder
    matchId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TransactionCountOrderByAggregateInput
    _avg?: TransactionAvgOrderByAggregateInput
    _max?: TransactionMaxOrderByAggregateInput
    _min?: TransactionMinOrderByAggregateInput
    _sum?: TransactionSumOrderByAggregateInput
  }

  export type TransactionScalarWhereWithAggregatesInput = {
    AND?: TransactionScalarWhereWithAggregatesInput | TransactionScalarWhereWithAggregatesInput[]
    OR?: TransactionScalarWhereWithAggregatesInput[]
    NOT?: TransactionScalarWhereWithAggregatesInput | TransactionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Transaction"> | number
    userId?: IntWithAggregatesFilter<"Transaction"> | number
    transactionDate?: DateTimeWithAggregatesFilter<"Transaction"> | Date | string
    value?: DecimalWithAggregatesFilter<"Transaction"> | Decimal | DecimalJsLike | number | string
    currency?: StringWithAggregatesFilter<"Transaction"> | string
    description?: StringWithAggregatesFilter<"Transaction"> | string
    matchKey?: StringWithAggregatesFilter<"Transaction"> | string
    bankAccount?: StringWithAggregatesFilter<"Transaction"> | string
    templateId?: IntWithAggregatesFilter<"Transaction"> | number
    matchId?: IntWithAggregatesFilter<"Transaction"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Transaction"> | Date | string
  }

  export type UserAccountCreateInput = {
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionGroups?: TransactionGroupCreateNestedManyWithoutUserInput
    transactionCategories?: TransactionCategoryCreateNestedManyWithoutUserInput
    importTemplates?: ImportTemplateCreateNestedManyWithoutUserInput
    transactionMatches?: TransactionMatchCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
  }

  export type UserAccountUncheckedCreateInput = {
    id?: number
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionGroups?: TransactionGroupUncheckedCreateNestedManyWithoutUserInput
    transactionCategories?: TransactionCategoryUncheckedCreateNestedManyWithoutUserInput
    importTemplates?: ImportTemplateUncheckedCreateNestedManyWithoutUserInput
    transactionMatches?: TransactionMatchUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserAccountUpdateInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionGroups?: TransactionGroupUpdateManyWithoutUserNestedInput
    transactionCategories?: TransactionCategoryUpdateManyWithoutUserNestedInput
    importTemplates?: ImportTemplateUpdateManyWithoutUserNestedInput
    transactionMatches?: TransactionMatchUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
  }

  export type UserAccountUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionGroups?: TransactionGroupUncheckedUpdateManyWithoutUserNestedInput
    transactionCategories?: TransactionCategoryUncheckedUpdateManyWithoutUserNestedInput
    importTemplates?: ImportTemplateUncheckedUpdateManyWithoutUserNestedInput
    transactionMatches?: TransactionMatchUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserAccountCreateManyInput = {
    id?: number
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserAccountUpdateManyMutationInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserAccountUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionGroupCreateInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionGroupsInput
    categories?: TransactionCategoryCreateNestedManyWithoutGroupInput
  }

  export type TransactionGroupUncheckedCreateInput = {
    id?: number
    userId: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    categories?: TransactionCategoryUncheckedCreateNestedManyWithoutGroupInput
  }

  export type TransactionGroupUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionGroupsNestedInput
    categories?: TransactionCategoryUpdateManyWithoutGroupNestedInput
  }

  export type TransactionGroupUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categories?: TransactionCategoryUncheckedUpdateManyWithoutGroupNestedInput
  }

  export type TransactionGroupCreateManyInput = {
    id?: number
    userId: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionGroupUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionGroupUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCategoryCreateInput = {
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionCategoriesInput
    group: TransactionGroupCreateNestedOneWithoutCategoriesInput
    matches?: TransactionMatchCreateNestedManyWithoutCategoryInput
  }

  export type TransactionCategoryUncheckedCreateInput = {
    id?: number
    userId: number
    name: string
    groupId: number
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    matches?: TransactionMatchUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type TransactionCategoryUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionCategoriesNestedInput
    group?: TransactionGroupUpdateOneRequiredWithoutCategoriesNestedInput
    matches?: TransactionMatchUpdateManyWithoutCategoryNestedInput
  }

  export type TransactionCategoryUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    groupId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    matches?: TransactionMatchUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type TransactionCategoryCreateManyInput = {
    id?: number
    userId: number
    name: string
    groupId: number
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCategoryUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCategoryUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    groupId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ImportTemplateCreateInput = {
    name: string
    dateColumn: number
    descriptionColumn: number
    bankAccountColumn: number
    amountColumn?: number | null
    creditColumn?: number | null
    debitColumn?: number | null
    hasSingleAmountColumn: boolean
    dateFormat: string
    excludePatterns?: ImportTemplateCreateexcludePatternsInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutImportTemplatesInput
    transactions?: TransactionCreateNestedManyWithoutTemplateInput
  }

  export type ImportTemplateUncheckedCreateInput = {
    id?: number
    userId: number
    name: string
    dateColumn: number
    descriptionColumn: number
    bankAccountColumn: number
    amountColumn?: number | null
    creditColumn?: number | null
    debitColumn?: number | null
    hasSingleAmountColumn: boolean
    dateFormat: string
    excludePatterns?: ImportTemplateCreateexcludePatternsInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: TransactionUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type ImportTemplateUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    dateColumn?: IntFieldUpdateOperationsInput | number
    descriptionColumn?: IntFieldUpdateOperationsInput | number
    bankAccountColumn?: IntFieldUpdateOperationsInput | number
    amountColumn?: NullableIntFieldUpdateOperationsInput | number | null
    creditColumn?: NullableIntFieldUpdateOperationsInput | number | null
    debitColumn?: NullableIntFieldUpdateOperationsInput | number | null
    hasSingleAmountColumn?: BoolFieldUpdateOperationsInput | boolean
    dateFormat?: StringFieldUpdateOperationsInput | string
    excludePatterns?: ImportTemplateUpdateexcludePatternsInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutImportTemplatesNestedInput
    transactions?: TransactionUpdateManyWithoutTemplateNestedInput
  }

  export type ImportTemplateUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    dateColumn?: IntFieldUpdateOperationsInput | number
    descriptionColumn?: IntFieldUpdateOperationsInput | number
    bankAccountColumn?: IntFieldUpdateOperationsInput | number
    amountColumn?: NullableIntFieldUpdateOperationsInput | number | null
    creditColumn?: NullableIntFieldUpdateOperationsInput | number | null
    debitColumn?: NullableIntFieldUpdateOperationsInput | number | null
    hasSingleAmountColumn?: BoolFieldUpdateOperationsInput | boolean
    dateFormat?: StringFieldUpdateOperationsInput | string
    excludePatterns?: ImportTemplateUpdateexcludePatternsInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: TransactionUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type ImportTemplateCreateManyInput = {
    id?: number
    userId: number
    name: string
    dateColumn: number
    descriptionColumn: number
    bankAccountColumn: number
    amountColumn?: number | null
    creditColumn?: number | null
    debitColumn?: number | null
    hasSingleAmountColumn: boolean
    dateFormat: string
    excludePatterns?: ImportTemplateCreateexcludePatternsInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ImportTemplateUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    dateColumn?: IntFieldUpdateOperationsInput | number
    descriptionColumn?: IntFieldUpdateOperationsInput | number
    bankAccountColumn?: IntFieldUpdateOperationsInput | number
    amountColumn?: NullableIntFieldUpdateOperationsInput | number | null
    creditColumn?: NullableIntFieldUpdateOperationsInput | number | null
    debitColumn?: NullableIntFieldUpdateOperationsInput | number | null
    hasSingleAmountColumn?: BoolFieldUpdateOperationsInput | boolean
    dateFormat?: StringFieldUpdateOperationsInput | string
    excludePatterns?: ImportTemplateUpdateexcludePatternsInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ImportTemplateUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    dateColumn?: IntFieldUpdateOperationsInput | number
    descriptionColumn?: IntFieldUpdateOperationsInput | number
    bankAccountColumn?: IntFieldUpdateOperationsInput | number
    amountColumn?: NullableIntFieldUpdateOperationsInput | number | null
    creditColumn?: NullableIntFieldUpdateOperationsInput | number | null
    debitColumn?: NullableIntFieldUpdateOperationsInput | number | null
    hasSingleAmountColumn?: BoolFieldUpdateOperationsInput | boolean
    dateFormat?: StringFieldUpdateOperationsInput | string
    excludePatterns?: ImportTemplateUpdateexcludePatternsInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionMatchCreateInput = {
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionMatchesInput
    category: TransactionCategoryCreateNestedOneWithoutMatchesInput
    transactions?: TransactionCreateNestedManyWithoutMatchInput
  }

  export type TransactionMatchUncheckedCreateInput = {
    id?: number
    userId: number
    categoryId: number
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: TransactionUncheckedCreateNestedManyWithoutMatchInput
  }

  export type TransactionMatchUpdateInput = {
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionMatchesNestedInput
    category?: TransactionCategoryUpdateOneRequiredWithoutMatchesNestedInput
    transactions?: TransactionUpdateManyWithoutMatchNestedInput
  }

  export type TransactionMatchUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: TransactionUncheckedUpdateManyWithoutMatchNestedInput
  }

  export type TransactionMatchCreateManyInput = {
    id?: number
    userId: number
    categoryId: number
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionMatchUpdateManyMutationInput = {
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionMatchUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCreateInput = {
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionsInput
    template: ImportTemplateCreateNestedOneWithoutTransactionsInput
    match: TransactionMatchCreateNestedOneWithoutTransactionsInput
  }

  export type TransactionUncheckedCreateInput = {
    id?: number
    userId: number
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    templateId: number
    matchId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionUpdateInput = {
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionsNestedInput
    template?: ImportTemplateUpdateOneRequiredWithoutTransactionsNestedInput
    match?: TransactionMatchUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type TransactionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    templateId?: IntFieldUpdateOperationsInput | number
    matchId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCreateManyInput = {
    id?: number
    userId: number
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    templateId: number
    matchId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionUpdateManyMutationInput = {
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    templateId?: IntFieldUpdateOperationsInput | number
    matchId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type TransactionGroupListRelationFilter = {
    every?: TransactionGroupWhereInput
    some?: TransactionGroupWhereInput
    none?: TransactionGroupWhereInput
  }

  export type TransactionCategoryListRelationFilter = {
    every?: TransactionCategoryWhereInput
    some?: TransactionCategoryWhereInput
    none?: TransactionCategoryWhereInput
  }

  export type ImportTemplateListRelationFilter = {
    every?: ImportTemplateWhereInput
    some?: ImportTemplateWhereInput
    none?: ImportTemplateWhereInput
  }

  export type TransactionMatchListRelationFilter = {
    every?: TransactionMatchWhereInput
    some?: TransactionMatchWhereInput
    none?: TransactionMatchWhereInput
  }

  export type TransactionListRelationFilter = {
    every?: TransactionWhereInput
    some?: TransactionWhereInput
    none?: TransactionWhereInput
  }

  export type TransactionGroupOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TransactionCategoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ImportTemplateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TransactionMatchOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserAccountCountOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAccountAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserAccountMaxOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAccountMinOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAccountSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UserAccountScalarRelationFilter = {
    is?: UserAccountWhereInput
    isNot?: UserAccountWhereInput
  }

  export type TransactionGroupUserIdNameCompoundUniqueInput = {
    userId: number
    name: string
  }

  export type TransactionGroupCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionGroupAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type TransactionGroupMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionGroupMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionGroupSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type TransactionGroupScalarRelationFilter = {
    is?: TransactionGroupWhereInput
    isNot?: TransactionGroupWhereInput
  }

  export type TransactionCategoryUserIdGroupIdNameCompoundUniqueInput = {
    userId: number
    groupId: number
    name: string
  }

  export type TransactionCategoryCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    groupId?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionCategoryAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    groupId?: SortOrder
  }

  export type TransactionCategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    groupId?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionCategoryMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    groupId?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionCategorySumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    groupId?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ImportTemplateUserIdNameCompoundUniqueInput = {
    userId: number
    name: string
  }

  export type ImportTemplateCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    dateColumn?: SortOrder
    descriptionColumn?: SortOrder
    bankAccountColumn?: SortOrder
    amountColumn?: SortOrder
    creditColumn?: SortOrder
    debitColumn?: SortOrder
    hasSingleAmountColumn?: SortOrder
    dateFormat?: SortOrder
    excludePatterns?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ImportTemplateAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    dateColumn?: SortOrder
    descriptionColumn?: SortOrder
    bankAccountColumn?: SortOrder
    amountColumn?: SortOrder
    creditColumn?: SortOrder
    debitColumn?: SortOrder
  }

  export type ImportTemplateMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    dateColumn?: SortOrder
    descriptionColumn?: SortOrder
    bankAccountColumn?: SortOrder
    amountColumn?: SortOrder
    creditColumn?: SortOrder
    debitColumn?: SortOrder
    hasSingleAmountColumn?: SortOrder
    dateFormat?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ImportTemplateMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    dateColumn?: SortOrder
    descriptionColumn?: SortOrder
    bankAccountColumn?: SortOrder
    amountColumn?: SortOrder
    creditColumn?: SortOrder
    debitColumn?: SortOrder
    hasSingleAmountColumn?: SortOrder
    dateFormat?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ImportTemplateSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    dateColumn?: SortOrder
    descriptionColumn?: SortOrder
    bankAccountColumn?: SortOrder
    amountColumn?: SortOrder
    creditColumn?: SortOrder
    debitColumn?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type TransactionCategoryScalarRelationFilter = {
    is?: TransactionCategoryWhereInput
    isNot?: TransactionCategoryWhereInput
  }

  export type TransactionMatchUserIdCategoryIdWordsCompoundUniqueInput = {
    userId: number
    categoryId: number
    words: string
  }

  export type TransactionMatchCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    categoryId?: SortOrder
    words?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionMatchAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    categoryId?: SortOrder
  }

  export type TransactionMatchMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    categoryId?: SortOrder
    words?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionMatchMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    categoryId?: SortOrder
    words?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionMatchSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    categoryId?: SortOrder
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type ImportTemplateScalarRelationFilter = {
    is?: ImportTemplateWhereInput
    isNot?: ImportTemplateWhereInput
  }

  export type TransactionMatchScalarRelationFilter = {
    is?: TransactionMatchWhereInput
    isNot?: TransactionMatchWhereInput
  }

  export type TransactionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    transactionDate?: SortOrder
    value?: SortOrder
    currency?: SortOrder
    description?: SortOrder
    matchKey?: SortOrder
    bankAccount?: SortOrder
    templateId?: SortOrder
    matchId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    value?: SortOrder
    templateId?: SortOrder
    matchId?: SortOrder
  }

  export type TransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    transactionDate?: SortOrder
    value?: SortOrder
    currency?: SortOrder
    description?: SortOrder
    matchKey?: SortOrder
    bankAccount?: SortOrder
    templateId?: SortOrder
    matchId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    transactionDate?: SortOrder
    value?: SortOrder
    currency?: SortOrder
    description?: SortOrder
    matchKey?: SortOrder
    bankAccount?: SortOrder
    templateId?: SortOrder
    matchId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TransactionSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    value?: SortOrder
    templateId?: SortOrder
    matchId?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type TransactionGroupCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionGroupCreateWithoutUserInput, TransactionGroupUncheckedCreateWithoutUserInput> | TransactionGroupCreateWithoutUserInput[] | TransactionGroupUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionGroupCreateOrConnectWithoutUserInput | TransactionGroupCreateOrConnectWithoutUserInput[]
    createMany?: TransactionGroupCreateManyUserInputEnvelope
    connect?: TransactionGroupWhereUniqueInput | TransactionGroupWhereUniqueInput[]
  }

  export type TransactionCategoryCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionCategoryCreateWithoutUserInput, TransactionCategoryUncheckedCreateWithoutUserInput> | TransactionCategoryCreateWithoutUserInput[] | TransactionCategoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCategoryCreateOrConnectWithoutUserInput | TransactionCategoryCreateOrConnectWithoutUserInput[]
    createMany?: TransactionCategoryCreateManyUserInputEnvelope
    connect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
  }

  export type ImportTemplateCreateNestedManyWithoutUserInput = {
    create?: XOR<ImportTemplateCreateWithoutUserInput, ImportTemplateUncheckedCreateWithoutUserInput> | ImportTemplateCreateWithoutUserInput[] | ImportTemplateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ImportTemplateCreateOrConnectWithoutUserInput | ImportTemplateCreateOrConnectWithoutUserInput[]
    createMany?: ImportTemplateCreateManyUserInputEnvelope
    connect?: ImportTemplateWhereUniqueInput | ImportTemplateWhereUniqueInput[]
  }

  export type TransactionMatchCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionMatchCreateWithoutUserInput, TransactionMatchUncheckedCreateWithoutUserInput> | TransactionMatchCreateWithoutUserInput[] | TransactionMatchUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionMatchCreateOrConnectWithoutUserInput | TransactionMatchCreateOrConnectWithoutUserInput[]
    createMany?: TransactionMatchCreateManyUserInputEnvelope
    connect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
  }

  export type TransactionCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput> | TransactionCreateWithoutUserInput[] | TransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutUserInput | TransactionCreateOrConnectWithoutUserInput[]
    createMany?: TransactionCreateManyUserInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type TransactionGroupUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionGroupCreateWithoutUserInput, TransactionGroupUncheckedCreateWithoutUserInput> | TransactionGroupCreateWithoutUserInput[] | TransactionGroupUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionGroupCreateOrConnectWithoutUserInput | TransactionGroupCreateOrConnectWithoutUserInput[]
    createMany?: TransactionGroupCreateManyUserInputEnvelope
    connect?: TransactionGroupWhereUniqueInput | TransactionGroupWhereUniqueInput[]
  }

  export type TransactionCategoryUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionCategoryCreateWithoutUserInput, TransactionCategoryUncheckedCreateWithoutUserInput> | TransactionCategoryCreateWithoutUserInput[] | TransactionCategoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCategoryCreateOrConnectWithoutUserInput | TransactionCategoryCreateOrConnectWithoutUserInput[]
    createMany?: TransactionCategoryCreateManyUserInputEnvelope
    connect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
  }

  export type ImportTemplateUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ImportTemplateCreateWithoutUserInput, ImportTemplateUncheckedCreateWithoutUserInput> | ImportTemplateCreateWithoutUserInput[] | ImportTemplateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ImportTemplateCreateOrConnectWithoutUserInput | ImportTemplateCreateOrConnectWithoutUserInput[]
    createMany?: ImportTemplateCreateManyUserInputEnvelope
    connect?: ImportTemplateWhereUniqueInput | ImportTemplateWhereUniqueInput[]
  }

  export type TransactionMatchUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionMatchCreateWithoutUserInput, TransactionMatchUncheckedCreateWithoutUserInput> | TransactionMatchCreateWithoutUserInput[] | TransactionMatchUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionMatchCreateOrConnectWithoutUserInput | TransactionMatchCreateOrConnectWithoutUserInput[]
    createMany?: TransactionMatchCreateManyUserInputEnvelope
    connect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
  }

  export type TransactionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput> | TransactionCreateWithoutUserInput[] | TransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutUserInput | TransactionCreateOrConnectWithoutUserInput[]
    createMany?: TransactionCreateManyUserInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type TransactionGroupUpdateManyWithoutUserNestedInput = {
    create?: XOR<TransactionGroupCreateWithoutUserInput, TransactionGroupUncheckedCreateWithoutUserInput> | TransactionGroupCreateWithoutUserInput[] | TransactionGroupUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionGroupCreateOrConnectWithoutUserInput | TransactionGroupCreateOrConnectWithoutUserInput[]
    upsert?: TransactionGroupUpsertWithWhereUniqueWithoutUserInput | TransactionGroupUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TransactionGroupCreateManyUserInputEnvelope
    set?: TransactionGroupWhereUniqueInput | TransactionGroupWhereUniqueInput[]
    disconnect?: TransactionGroupWhereUniqueInput | TransactionGroupWhereUniqueInput[]
    delete?: TransactionGroupWhereUniqueInput | TransactionGroupWhereUniqueInput[]
    connect?: TransactionGroupWhereUniqueInput | TransactionGroupWhereUniqueInput[]
    update?: TransactionGroupUpdateWithWhereUniqueWithoutUserInput | TransactionGroupUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TransactionGroupUpdateManyWithWhereWithoutUserInput | TransactionGroupUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TransactionGroupScalarWhereInput | TransactionGroupScalarWhereInput[]
  }

  export type TransactionCategoryUpdateManyWithoutUserNestedInput = {
    create?: XOR<TransactionCategoryCreateWithoutUserInput, TransactionCategoryUncheckedCreateWithoutUserInput> | TransactionCategoryCreateWithoutUserInput[] | TransactionCategoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCategoryCreateOrConnectWithoutUserInput | TransactionCategoryCreateOrConnectWithoutUserInput[]
    upsert?: TransactionCategoryUpsertWithWhereUniqueWithoutUserInput | TransactionCategoryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TransactionCategoryCreateManyUserInputEnvelope
    set?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    disconnect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    delete?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    connect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    update?: TransactionCategoryUpdateWithWhereUniqueWithoutUserInput | TransactionCategoryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TransactionCategoryUpdateManyWithWhereWithoutUserInput | TransactionCategoryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TransactionCategoryScalarWhereInput | TransactionCategoryScalarWhereInput[]
  }

  export type ImportTemplateUpdateManyWithoutUserNestedInput = {
    create?: XOR<ImportTemplateCreateWithoutUserInput, ImportTemplateUncheckedCreateWithoutUserInput> | ImportTemplateCreateWithoutUserInput[] | ImportTemplateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ImportTemplateCreateOrConnectWithoutUserInput | ImportTemplateCreateOrConnectWithoutUserInput[]
    upsert?: ImportTemplateUpsertWithWhereUniqueWithoutUserInput | ImportTemplateUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ImportTemplateCreateManyUserInputEnvelope
    set?: ImportTemplateWhereUniqueInput | ImportTemplateWhereUniqueInput[]
    disconnect?: ImportTemplateWhereUniqueInput | ImportTemplateWhereUniqueInput[]
    delete?: ImportTemplateWhereUniqueInput | ImportTemplateWhereUniqueInput[]
    connect?: ImportTemplateWhereUniqueInput | ImportTemplateWhereUniqueInput[]
    update?: ImportTemplateUpdateWithWhereUniqueWithoutUserInput | ImportTemplateUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ImportTemplateUpdateManyWithWhereWithoutUserInput | ImportTemplateUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ImportTemplateScalarWhereInput | ImportTemplateScalarWhereInput[]
  }

  export type TransactionMatchUpdateManyWithoutUserNestedInput = {
    create?: XOR<TransactionMatchCreateWithoutUserInput, TransactionMatchUncheckedCreateWithoutUserInput> | TransactionMatchCreateWithoutUserInput[] | TransactionMatchUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionMatchCreateOrConnectWithoutUserInput | TransactionMatchCreateOrConnectWithoutUserInput[]
    upsert?: TransactionMatchUpsertWithWhereUniqueWithoutUserInput | TransactionMatchUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TransactionMatchCreateManyUserInputEnvelope
    set?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    disconnect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    delete?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    connect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    update?: TransactionMatchUpdateWithWhereUniqueWithoutUserInput | TransactionMatchUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TransactionMatchUpdateManyWithWhereWithoutUserInput | TransactionMatchUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TransactionMatchScalarWhereInput | TransactionMatchScalarWhereInput[]
  }

  export type TransactionUpdateManyWithoutUserNestedInput = {
    create?: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput> | TransactionCreateWithoutUserInput[] | TransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutUserInput | TransactionCreateOrConnectWithoutUserInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutUserInput | TransactionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TransactionCreateManyUserInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutUserInput | TransactionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutUserInput | TransactionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type TransactionGroupUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<TransactionGroupCreateWithoutUserInput, TransactionGroupUncheckedCreateWithoutUserInput> | TransactionGroupCreateWithoutUserInput[] | TransactionGroupUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionGroupCreateOrConnectWithoutUserInput | TransactionGroupCreateOrConnectWithoutUserInput[]
    upsert?: TransactionGroupUpsertWithWhereUniqueWithoutUserInput | TransactionGroupUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TransactionGroupCreateManyUserInputEnvelope
    set?: TransactionGroupWhereUniqueInput | TransactionGroupWhereUniqueInput[]
    disconnect?: TransactionGroupWhereUniqueInput | TransactionGroupWhereUniqueInput[]
    delete?: TransactionGroupWhereUniqueInput | TransactionGroupWhereUniqueInput[]
    connect?: TransactionGroupWhereUniqueInput | TransactionGroupWhereUniqueInput[]
    update?: TransactionGroupUpdateWithWhereUniqueWithoutUserInput | TransactionGroupUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TransactionGroupUpdateManyWithWhereWithoutUserInput | TransactionGroupUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TransactionGroupScalarWhereInput | TransactionGroupScalarWhereInput[]
  }

  export type TransactionCategoryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<TransactionCategoryCreateWithoutUserInput, TransactionCategoryUncheckedCreateWithoutUserInput> | TransactionCategoryCreateWithoutUserInput[] | TransactionCategoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCategoryCreateOrConnectWithoutUserInput | TransactionCategoryCreateOrConnectWithoutUserInput[]
    upsert?: TransactionCategoryUpsertWithWhereUniqueWithoutUserInput | TransactionCategoryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TransactionCategoryCreateManyUserInputEnvelope
    set?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    disconnect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    delete?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    connect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    update?: TransactionCategoryUpdateWithWhereUniqueWithoutUserInput | TransactionCategoryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TransactionCategoryUpdateManyWithWhereWithoutUserInput | TransactionCategoryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TransactionCategoryScalarWhereInput | TransactionCategoryScalarWhereInput[]
  }

  export type ImportTemplateUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ImportTemplateCreateWithoutUserInput, ImportTemplateUncheckedCreateWithoutUserInput> | ImportTemplateCreateWithoutUserInput[] | ImportTemplateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ImportTemplateCreateOrConnectWithoutUserInput | ImportTemplateCreateOrConnectWithoutUserInput[]
    upsert?: ImportTemplateUpsertWithWhereUniqueWithoutUserInput | ImportTemplateUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ImportTemplateCreateManyUserInputEnvelope
    set?: ImportTemplateWhereUniqueInput | ImportTemplateWhereUniqueInput[]
    disconnect?: ImportTemplateWhereUniqueInput | ImportTemplateWhereUniqueInput[]
    delete?: ImportTemplateWhereUniqueInput | ImportTemplateWhereUniqueInput[]
    connect?: ImportTemplateWhereUniqueInput | ImportTemplateWhereUniqueInput[]
    update?: ImportTemplateUpdateWithWhereUniqueWithoutUserInput | ImportTemplateUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ImportTemplateUpdateManyWithWhereWithoutUserInput | ImportTemplateUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ImportTemplateScalarWhereInput | ImportTemplateScalarWhereInput[]
  }

  export type TransactionMatchUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<TransactionMatchCreateWithoutUserInput, TransactionMatchUncheckedCreateWithoutUserInput> | TransactionMatchCreateWithoutUserInput[] | TransactionMatchUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionMatchCreateOrConnectWithoutUserInput | TransactionMatchCreateOrConnectWithoutUserInput[]
    upsert?: TransactionMatchUpsertWithWhereUniqueWithoutUserInput | TransactionMatchUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TransactionMatchCreateManyUserInputEnvelope
    set?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    disconnect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    delete?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    connect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    update?: TransactionMatchUpdateWithWhereUniqueWithoutUserInput | TransactionMatchUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TransactionMatchUpdateManyWithWhereWithoutUserInput | TransactionMatchUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TransactionMatchScalarWhereInput | TransactionMatchScalarWhereInput[]
  }

  export type TransactionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput> | TransactionCreateWithoutUserInput[] | TransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutUserInput | TransactionCreateOrConnectWithoutUserInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutUserInput | TransactionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TransactionCreateManyUserInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutUserInput | TransactionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutUserInput | TransactionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type UserAccountCreateNestedOneWithoutTransactionGroupsInput = {
    create?: XOR<UserAccountCreateWithoutTransactionGroupsInput, UserAccountUncheckedCreateWithoutTransactionGroupsInput>
    connectOrCreate?: UserAccountCreateOrConnectWithoutTransactionGroupsInput
    connect?: UserAccountWhereUniqueInput
  }

  export type TransactionCategoryCreateNestedManyWithoutGroupInput = {
    create?: XOR<TransactionCategoryCreateWithoutGroupInput, TransactionCategoryUncheckedCreateWithoutGroupInput> | TransactionCategoryCreateWithoutGroupInput[] | TransactionCategoryUncheckedCreateWithoutGroupInput[]
    connectOrCreate?: TransactionCategoryCreateOrConnectWithoutGroupInput | TransactionCategoryCreateOrConnectWithoutGroupInput[]
    createMany?: TransactionCategoryCreateManyGroupInputEnvelope
    connect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
  }

  export type TransactionCategoryUncheckedCreateNestedManyWithoutGroupInput = {
    create?: XOR<TransactionCategoryCreateWithoutGroupInput, TransactionCategoryUncheckedCreateWithoutGroupInput> | TransactionCategoryCreateWithoutGroupInput[] | TransactionCategoryUncheckedCreateWithoutGroupInput[]
    connectOrCreate?: TransactionCategoryCreateOrConnectWithoutGroupInput | TransactionCategoryCreateOrConnectWithoutGroupInput[]
    createMany?: TransactionCategoryCreateManyGroupInputEnvelope
    connect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
  }

  export type UserAccountUpdateOneRequiredWithoutTransactionGroupsNestedInput = {
    create?: XOR<UserAccountCreateWithoutTransactionGroupsInput, UserAccountUncheckedCreateWithoutTransactionGroupsInput>
    connectOrCreate?: UserAccountCreateOrConnectWithoutTransactionGroupsInput
    upsert?: UserAccountUpsertWithoutTransactionGroupsInput
    connect?: UserAccountWhereUniqueInput
    update?: XOR<XOR<UserAccountUpdateToOneWithWhereWithoutTransactionGroupsInput, UserAccountUpdateWithoutTransactionGroupsInput>, UserAccountUncheckedUpdateWithoutTransactionGroupsInput>
  }

  export type TransactionCategoryUpdateManyWithoutGroupNestedInput = {
    create?: XOR<TransactionCategoryCreateWithoutGroupInput, TransactionCategoryUncheckedCreateWithoutGroupInput> | TransactionCategoryCreateWithoutGroupInput[] | TransactionCategoryUncheckedCreateWithoutGroupInput[]
    connectOrCreate?: TransactionCategoryCreateOrConnectWithoutGroupInput | TransactionCategoryCreateOrConnectWithoutGroupInput[]
    upsert?: TransactionCategoryUpsertWithWhereUniqueWithoutGroupInput | TransactionCategoryUpsertWithWhereUniqueWithoutGroupInput[]
    createMany?: TransactionCategoryCreateManyGroupInputEnvelope
    set?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    disconnect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    delete?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    connect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    update?: TransactionCategoryUpdateWithWhereUniqueWithoutGroupInput | TransactionCategoryUpdateWithWhereUniqueWithoutGroupInput[]
    updateMany?: TransactionCategoryUpdateManyWithWhereWithoutGroupInput | TransactionCategoryUpdateManyWithWhereWithoutGroupInput[]
    deleteMany?: TransactionCategoryScalarWhereInput | TransactionCategoryScalarWhereInput[]
  }

  export type TransactionCategoryUncheckedUpdateManyWithoutGroupNestedInput = {
    create?: XOR<TransactionCategoryCreateWithoutGroupInput, TransactionCategoryUncheckedCreateWithoutGroupInput> | TransactionCategoryCreateWithoutGroupInput[] | TransactionCategoryUncheckedCreateWithoutGroupInput[]
    connectOrCreate?: TransactionCategoryCreateOrConnectWithoutGroupInput | TransactionCategoryCreateOrConnectWithoutGroupInput[]
    upsert?: TransactionCategoryUpsertWithWhereUniqueWithoutGroupInput | TransactionCategoryUpsertWithWhereUniqueWithoutGroupInput[]
    createMany?: TransactionCategoryCreateManyGroupInputEnvelope
    set?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    disconnect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    delete?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    connect?: TransactionCategoryWhereUniqueInput | TransactionCategoryWhereUniqueInput[]
    update?: TransactionCategoryUpdateWithWhereUniqueWithoutGroupInput | TransactionCategoryUpdateWithWhereUniqueWithoutGroupInput[]
    updateMany?: TransactionCategoryUpdateManyWithWhereWithoutGroupInput | TransactionCategoryUpdateManyWithWhereWithoutGroupInput[]
    deleteMany?: TransactionCategoryScalarWhereInput | TransactionCategoryScalarWhereInput[]
  }

  export type UserAccountCreateNestedOneWithoutTransactionCategoriesInput = {
    create?: XOR<UserAccountCreateWithoutTransactionCategoriesInput, UserAccountUncheckedCreateWithoutTransactionCategoriesInput>
    connectOrCreate?: UserAccountCreateOrConnectWithoutTransactionCategoriesInput
    connect?: UserAccountWhereUniqueInput
  }

  export type TransactionGroupCreateNestedOneWithoutCategoriesInput = {
    create?: XOR<TransactionGroupCreateWithoutCategoriesInput, TransactionGroupUncheckedCreateWithoutCategoriesInput>
    connectOrCreate?: TransactionGroupCreateOrConnectWithoutCategoriesInput
    connect?: TransactionGroupWhereUniqueInput
  }

  export type TransactionMatchCreateNestedManyWithoutCategoryInput = {
    create?: XOR<TransactionMatchCreateWithoutCategoryInput, TransactionMatchUncheckedCreateWithoutCategoryInput> | TransactionMatchCreateWithoutCategoryInput[] | TransactionMatchUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: TransactionMatchCreateOrConnectWithoutCategoryInput | TransactionMatchCreateOrConnectWithoutCategoryInput[]
    createMany?: TransactionMatchCreateManyCategoryInputEnvelope
    connect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
  }

  export type TransactionMatchUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: XOR<TransactionMatchCreateWithoutCategoryInput, TransactionMatchUncheckedCreateWithoutCategoryInput> | TransactionMatchCreateWithoutCategoryInput[] | TransactionMatchUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: TransactionMatchCreateOrConnectWithoutCategoryInput | TransactionMatchCreateOrConnectWithoutCategoryInput[]
    createMany?: TransactionMatchCreateManyCategoryInputEnvelope
    connect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
  }

  export type UserAccountUpdateOneRequiredWithoutTransactionCategoriesNestedInput = {
    create?: XOR<UserAccountCreateWithoutTransactionCategoriesInput, UserAccountUncheckedCreateWithoutTransactionCategoriesInput>
    connectOrCreate?: UserAccountCreateOrConnectWithoutTransactionCategoriesInput
    upsert?: UserAccountUpsertWithoutTransactionCategoriesInput
    connect?: UserAccountWhereUniqueInput
    update?: XOR<XOR<UserAccountUpdateToOneWithWhereWithoutTransactionCategoriesInput, UserAccountUpdateWithoutTransactionCategoriesInput>, UserAccountUncheckedUpdateWithoutTransactionCategoriesInput>
  }

  export type TransactionGroupUpdateOneRequiredWithoutCategoriesNestedInput = {
    create?: XOR<TransactionGroupCreateWithoutCategoriesInput, TransactionGroupUncheckedCreateWithoutCategoriesInput>
    connectOrCreate?: TransactionGroupCreateOrConnectWithoutCategoriesInput
    upsert?: TransactionGroupUpsertWithoutCategoriesInput
    connect?: TransactionGroupWhereUniqueInput
    update?: XOR<XOR<TransactionGroupUpdateToOneWithWhereWithoutCategoriesInput, TransactionGroupUpdateWithoutCategoriesInput>, TransactionGroupUncheckedUpdateWithoutCategoriesInput>
  }

  export type TransactionMatchUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<TransactionMatchCreateWithoutCategoryInput, TransactionMatchUncheckedCreateWithoutCategoryInput> | TransactionMatchCreateWithoutCategoryInput[] | TransactionMatchUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: TransactionMatchCreateOrConnectWithoutCategoryInput | TransactionMatchCreateOrConnectWithoutCategoryInput[]
    upsert?: TransactionMatchUpsertWithWhereUniqueWithoutCategoryInput | TransactionMatchUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: TransactionMatchCreateManyCategoryInputEnvelope
    set?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    disconnect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    delete?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    connect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    update?: TransactionMatchUpdateWithWhereUniqueWithoutCategoryInput | TransactionMatchUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: TransactionMatchUpdateManyWithWhereWithoutCategoryInput | TransactionMatchUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: TransactionMatchScalarWhereInput | TransactionMatchScalarWhereInput[]
  }

  export type TransactionMatchUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<TransactionMatchCreateWithoutCategoryInput, TransactionMatchUncheckedCreateWithoutCategoryInput> | TransactionMatchCreateWithoutCategoryInput[] | TransactionMatchUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: TransactionMatchCreateOrConnectWithoutCategoryInput | TransactionMatchCreateOrConnectWithoutCategoryInput[]
    upsert?: TransactionMatchUpsertWithWhereUniqueWithoutCategoryInput | TransactionMatchUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: TransactionMatchCreateManyCategoryInputEnvelope
    set?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    disconnect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    delete?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    connect?: TransactionMatchWhereUniqueInput | TransactionMatchWhereUniqueInput[]
    update?: TransactionMatchUpdateWithWhereUniqueWithoutCategoryInput | TransactionMatchUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: TransactionMatchUpdateManyWithWhereWithoutCategoryInput | TransactionMatchUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: TransactionMatchScalarWhereInput | TransactionMatchScalarWhereInput[]
  }

  export type ImportTemplateCreateexcludePatternsInput = {
    set: string[]
  }

  export type UserAccountCreateNestedOneWithoutImportTemplatesInput = {
    create?: XOR<UserAccountCreateWithoutImportTemplatesInput, UserAccountUncheckedCreateWithoutImportTemplatesInput>
    connectOrCreate?: UserAccountCreateOrConnectWithoutImportTemplatesInput
    connect?: UserAccountWhereUniqueInput
  }

  export type TransactionCreateNestedManyWithoutTemplateInput = {
    create?: XOR<TransactionCreateWithoutTemplateInput, TransactionUncheckedCreateWithoutTemplateInput> | TransactionCreateWithoutTemplateInput[] | TransactionUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutTemplateInput | TransactionCreateOrConnectWithoutTemplateInput[]
    createMany?: TransactionCreateManyTemplateInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type TransactionUncheckedCreateNestedManyWithoutTemplateInput = {
    create?: XOR<TransactionCreateWithoutTemplateInput, TransactionUncheckedCreateWithoutTemplateInput> | TransactionCreateWithoutTemplateInput[] | TransactionUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutTemplateInput | TransactionCreateOrConnectWithoutTemplateInput[]
    createMany?: TransactionCreateManyTemplateInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type ImportTemplateUpdateexcludePatternsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type UserAccountUpdateOneRequiredWithoutImportTemplatesNestedInput = {
    create?: XOR<UserAccountCreateWithoutImportTemplatesInput, UserAccountUncheckedCreateWithoutImportTemplatesInput>
    connectOrCreate?: UserAccountCreateOrConnectWithoutImportTemplatesInput
    upsert?: UserAccountUpsertWithoutImportTemplatesInput
    connect?: UserAccountWhereUniqueInput
    update?: XOR<XOR<UserAccountUpdateToOneWithWhereWithoutImportTemplatesInput, UserAccountUpdateWithoutImportTemplatesInput>, UserAccountUncheckedUpdateWithoutImportTemplatesInput>
  }

  export type TransactionUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<TransactionCreateWithoutTemplateInput, TransactionUncheckedCreateWithoutTemplateInput> | TransactionCreateWithoutTemplateInput[] | TransactionUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutTemplateInput | TransactionCreateOrConnectWithoutTemplateInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutTemplateInput | TransactionUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: TransactionCreateManyTemplateInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutTemplateInput | TransactionUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutTemplateInput | TransactionUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type TransactionUncheckedUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<TransactionCreateWithoutTemplateInput, TransactionUncheckedCreateWithoutTemplateInput> | TransactionCreateWithoutTemplateInput[] | TransactionUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutTemplateInput | TransactionCreateOrConnectWithoutTemplateInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutTemplateInput | TransactionUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: TransactionCreateManyTemplateInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutTemplateInput | TransactionUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutTemplateInput | TransactionUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type UserAccountCreateNestedOneWithoutTransactionMatchesInput = {
    create?: XOR<UserAccountCreateWithoutTransactionMatchesInput, UserAccountUncheckedCreateWithoutTransactionMatchesInput>
    connectOrCreate?: UserAccountCreateOrConnectWithoutTransactionMatchesInput
    connect?: UserAccountWhereUniqueInput
  }

  export type TransactionCategoryCreateNestedOneWithoutMatchesInput = {
    create?: XOR<TransactionCategoryCreateWithoutMatchesInput, TransactionCategoryUncheckedCreateWithoutMatchesInput>
    connectOrCreate?: TransactionCategoryCreateOrConnectWithoutMatchesInput
    connect?: TransactionCategoryWhereUniqueInput
  }

  export type TransactionCreateNestedManyWithoutMatchInput = {
    create?: XOR<TransactionCreateWithoutMatchInput, TransactionUncheckedCreateWithoutMatchInput> | TransactionCreateWithoutMatchInput[] | TransactionUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutMatchInput | TransactionCreateOrConnectWithoutMatchInput[]
    createMany?: TransactionCreateManyMatchInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type TransactionUncheckedCreateNestedManyWithoutMatchInput = {
    create?: XOR<TransactionCreateWithoutMatchInput, TransactionUncheckedCreateWithoutMatchInput> | TransactionCreateWithoutMatchInput[] | TransactionUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutMatchInput | TransactionCreateOrConnectWithoutMatchInput[]
    createMany?: TransactionCreateManyMatchInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type UserAccountUpdateOneRequiredWithoutTransactionMatchesNestedInput = {
    create?: XOR<UserAccountCreateWithoutTransactionMatchesInput, UserAccountUncheckedCreateWithoutTransactionMatchesInput>
    connectOrCreate?: UserAccountCreateOrConnectWithoutTransactionMatchesInput
    upsert?: UserAccountUpsertWithoutTransactionMatchesInput
    connect?: UserAccountWhereUniqueInput
    update?: XOR<XOR<UserAccountUpdateToOneWithWhereWithoutTransactionMatchesInput, UserAccountUpdateWithoutTransactionMatchesInput>, UserAccountUncheckedUpdateWithoutTransactionMatchesInput>
  }

  export type TransactionCategoryUpdateOneRequiredWithoutMatchesNestedInput = {
    create?: XOR<TransactionCategoryCreateWithoutMatchesInput, TransactionCategoryUncheckedCreateWithoutMatchesInput>
    connectOrCreate?: TransactionCategoryCreateOrConnectWithoutMatchesInput
    upsert?: TransactionCategoryUpsertWithoutMatchesInput
    connect?: TransactionCategoryWhereUniqueInput
    update?: XOR<XOR<TransactionCategoryUpdateToOneWithWhereWithoutMatchesInput, TransactionCategoryUpdateWithoutMatchesInput>, TransactionCategoryUncheckedUpdateWithoutMatchesInput>
  }

  export type TransactionUpdateManyWithoutMatchNestedInput = {
    create?: XOR<TransactionCreateWithoutMatchInput, TransactionUncheckedCreateWithoutMatchInput> | TransactionCreateWithoutMatchInput[] | TransactionUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutMatchInput | TransactionCreateOrConnectWithoutMatchInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutMatchInput | TransactionUpsertWithWhereUniqueWithoutMatchInput[]
    createMany?: TransactionCreateManyMatchInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutMatchInput | TransactionUpdateWithWhereUniqueWithoutMatchInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutMatchInput | TransactionUpdateManyWithWhereWithoutMatchInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type TransactionUncheckedUpdateManyWithoutMatchNestedInput = {
    create?: XOR<TransactionCreateWithoutMatchInput, TransactionUncheckedCreateWithoutMatchInput> | TransactionCreateWithoutMatchInput[] | TransactionUncheckedCreateWithoutMatchInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutMatchInput | TransactionCreateOrConnectWithoutMatchInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutMatchInput | TransactionUpsertWithWhereUniqueWithoutMatchInput[]
    createMany?: TransactionCreateManyMatchInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutMatchInput | TransactionUpdateWithWhereUniqueWithoutMatchInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutMatchInput | TransactionUpdateManyWithWhereWithoutMatchInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type UserAccountCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<UserAccountCreateWithoutTransactionsInput, UserAccountUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: UserAccountCreateOrConnectWithoutTransactionsInput
    connect?: UserAccountWhereUniqueInput
  }

  export type ImportTemplateCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<ImportTemplateCreateWithoutTransactionsInput, ImportTemplateUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: ImportTemplateCreateOrConnectWithoutTransactionsInput
    connect?: ImportTemplateWhereUniqueInput
  }

  export type TransactionMatchCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<TransactionMatchCreateWithoutTransactionsInput, TransactionMatchUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: TransactionMatchCreateOrConnectWithoutTransactionsInput
    connect?: TransactionMatchWhereUniqueInput
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type UserAccountUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<UserAccountCreateWithoutTransactionsInput, UserAccountUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: UserAccountCreateOrConnectWithoutTransactionsInput
    upsert?: UserAccountUpsertWithoutTransactionsInput
    connect?: UserAccountWhereUniqueInput
    update?: XOR<XOR<UserAccountUpdateToOneWithWhereWithoutTransactionsInput, UserAccountUpdateWithoutTransactionsInput>, UserAccountUncheckedUpdateWithoutTransactionsInput>
  }

  export type ImportTemplateUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<ImportTemplateCreateWithoutTransactionsInput, ImportTemplateUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: ImportTemplateCreateOrConnectWithoutTransactionsInput
    upsert?: ImportTemplateUpsertWithoutTransactionsInput
    connect?: ImportTemplateWhereUniqueInput
    update?: XOR<XOR<ImportTemplateUpdateToOneWithWhereWithoutTransactionsInput, ImportTemplateUpdateWithoutTransactionsInput>, ImportTemplateUncheckedUpdateWithoutTransactionsInput>
  }

  export type TransactionMatchUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<TransactionMatchCreateWithoutTransactionsInput, TransactionMatchUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: TransactionMatchCreateOrConnectWithoutTransactionsInput
    upsert?: TransactionMatchUpsertWithoutTransactionsInput
    connect?: TransactionMatchWhereUniqueInput
    update?: XOR<XOR<TransactionMatchUpdateToOneWithWhereWithoutTransactionsInput, TransactionMatchUpdateWithoutTransactionsInput>, TransactionMatchUncheckedUpdateWithoutTransactionsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type TransactionGroupCreateWithoutUserInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    categories?: TransactionCategoryCreateNestedManyWithoutGroupInput
  }

  export type TransactionGroupUncheckedCreateWithoutUserInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    categories?: TransactionCategoryUncheckedCreateNestedManyWithoutGroupInput
  }

  export type TransactionGroupCreateOrConnectWithoutUserInput = {
    where: TransactionGroupWhereUniqueInput
    create: XOR<TransactionGroupCreateWithoutUserInput, TransactionGroupUncheckedCreateWithoutUserInput>
  }

  export type TransactionGroupCreateManyUserInputEnvelope = {
    data: TransactionGroupCreateManyUserInput | TransactionGroupCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type TransactionCategoryCreateWithoutUserInput = {
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    group: TransactionGroupCreateNestedOneWithoutCategoriesInput
    matches?: TransactionMatchCreateNestedManyWithoutCategoryInput
  }

  export type TransactionCategoryUncheckedCreateWithoutUserInput = {
    id?: number
    name: string
    groupId: number
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    matches?: TransactionMatchUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type TransactionCategoryCreateOrConnectWithoutUserInput = {
    where: TransactionCategoryWhereUniqueInput
    create: XOR<TransactionCategoryCreateWithoutUserInput, TransactionCategoryUncheckedCreateWithoutUserInput>
  }

  export type TransactionCategoryCreateManyUserInputEnvelope = {
    data: TransactionCategoryCreateManyUserInput | TransactionCategoryCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ImportTemplateCreateWithoutUserInput = {
    name: string
    dateColumn: number
    descriptionColumn: number
    bankAccountColumn: number
    amountColumn?: number | null
    creditColumn?: number | null
    debitColumn?: number | null
    hasSingleAmountColumn: boolean
    dateFormat: string
    excludePatterns?: ImportTemplateCreateexcludePatternsInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: TransactionCreateNestedManyWithoutTemplateInput
  }

  export type ImportTemplateUncheckedCreateWithoutUserInput = {
    id?: number
    name: string
    dateColumn: number
    descriptionColumn: number
    bankAccountColumn: number
    amountColumn?: number | null
    creditColumn?: number | null
    debitColumn?: number | null
    hasSingleAmountColumn: boolean
    dateFormat: string
    excludePatterns?: ImportTemplateCreateexcludePatternsInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: TransactionUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type ImportTemplateCreateOrConnectWithoutUserInput = {
    where: ImportTemplateWhereUniqueInput
    create: XOR<ImportTemplateCreateWithoutUserInput, ImportTemplateUncheckedCreateWithoutUserInput>
  }

  export type ImportTemplateCreateManyUserInputEnvelope = {
    data: ImportTemplateCreateManyUserInput | ImportTemplateCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type TransactionMatchCreateWithoutUserInput = {
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
    category: TransactionCategoryCreateNestedOneWithoutMatchesInput
    transactions?: TransactionCreateNestedManyWithoutMatchInput
  }

  export type TransactionMatchUncheckedCreateWithoutUserInput = {
    id?: number
    categoryId: number
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: TransactionUncheckedCreateNestedManyWithoutMatchInput
  }

  export type TransactionMatchCreateOrConnectWithoutUserInput = {
    where: TransactionMatchWhereUniqueInput
    create: XOR<TransactionMatchCreateWithoutUserInput, TransactionMatchUncheckedCreateWithoutUserInput>
  }

  export type TransactionMatchCreateManyUserInputEnvelope = {
    data: TransactionMatchCreateManyUserInput | TransactionMatchCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type TransactionCreateWithoutUserInput = {
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    createdAt?: Date | string
    updatedAt?: Date | string
    template: ImportTemplateCreateNestedOneWithoutTransactionsInput
    match: TransactionMatchCreateNestedOneWithoutTransactionsInput
  }

  export type TransactionUncheckedCreateWithoutUserInput = {
    id?: number
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    templateId: number
    matchId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCreateOrConnectWithoutUserInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput>
  }

  export type TransactionCreateManyUserInputEnvelope = {
    data: TransactionCreateManyUserInput | TransactionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type TransactionGroupUpsertWithWhereUniqueWithoutUserInput = {
    where: TransactionGroupWhereUniqueInput
    update: XOR<TransactionGroupUpdateWithoutUserInput, TransactionGroupUncheckedUpdateWithoutUserInput>
    create: XOR<TransactionGroupCreateWithoutUserInput, TransactionGroupUncheckedCreateWithoutUserInput>
  }

  export type TransactionGroupUpdateWithWhereUniqueWithoutUserInput = {
    where: TransactionGroupWhereUniqueInput
    data: XOR<TransactionGroupUpdateWithoutUserInput, TransactionGroupUncheckedUpdateWithoutUserInput>
  }

  export type TransactionGroupUpdateManyWithWhereWithoutUserInput = {
    where: TransactionGroupScalarWhereInput
    data: XOR<TransactionGroupUpdateManyMutationInput, TransactionGroupUncheckedUpdateManyWithoutUserInput>
  }

  export type TransactionGroupScalarWhereInput = {
    AND?: TransactionGroupScalarWhereInput | TransactionGroupScalarWhereInput[]
    OR?: TransactionGroupScalarWhereInput[]
    NOT?: TransactionGroupScalarWhereInput | TransactionGroupScalarWhereInput[]
    id?: IntFilter<"TransactionGroup"> | number
    userId?: IntFilter<"TransactionGroup"> | number
    name?: StringFilter<"TransactionGroup"> | string
    createdAt?: DateTimeFilter<"TransactionGroup"> | Date | string
    updatedAt?: DateTimeFilter<"TransactionGroup"> | Date | string
  }

  export type TransactionCategoryUpsertWithWhereUniqueWithoutUserInput = {
    where: TransactionCategoryWhereUniqueInput
    update: XOR<TransactionCategoryUpdateWithoutUserInput, TransactionCategoryUncheckedUpdateWithoutUserInput>
    create: XOR<TransactionCategoryCreateWithoutUserInput, TransactionCategoryUncheckedCreateWithoutUserInput>
  }

  export type TransactionCategoryUpdateWithWhereUniqueWithoutUserInput = {
    where: TransactionCategoryWhereUniqueInput
    data: XOR<TransactionCategoryUpdateWithoutUserInput, TransactionCategoryUncheckedUpdateWithoutUserInput>
  }

  export type TransactionCategoryUpdateManyWithWhereWithoutUserInput = {
    where: TransactionCategoryScalarWhereInput
    data: XOR<TransactionCategoryUpdateManyMutationInput, TransactionCategoryUncheckedUpdateManyWithoutUserInput>
  }

  export type TransactionCategoryScalarWhereInput = {
    AND?: TransactionCategoryScalarWhereInput | TransactionCategoryScalarWhereInput[]
    OR?: TransactionCategoryScalarWhereInput[]
    NOT?: TransactionCategoryScalarWhereInput | TransactionCategoryScalarWhereInput[]
    id?: IntFilter<"TransactionCategory"> | number
    userId?: IntFilter<"TransactionCategory"> | number
    name?: StringFilter<"TransactionCategory"> | string
    groupId?: IntFilter<"TransactionCategory"> | number
    type?: StringFilter<"TransactionCategory"> | string
    createdAt?: DateTimeFilter<"TransactionCategory"> | Date | string
    updatedAt?: DateTimeFilter<"TransactionCategory"> | Date | string
  }

  export type ImportTemplateUpsertWithWhereUniqueWithoutUserInput = {
    where: ImportTemplateWhereUniqueInput
    update: XOR<ImportTemplateUpdateWithoutUserInput, ImportTemplateUncheckedUpdateWithoutUserInput>
    create: XOR<ImportTemplateCreateWithoutUserInput, ImportTemplateUncheckedCreateWithoutUserInput>
  }

  export type ImportTemplateUpdateWithWhereUniqueWithoutUserInput = {
    where: ImportTemplateWhereUniqueInput
    data: XOR<ImportTemplateUpdateWithoutUserInput, ImportTemplateUncheckedUpdateWithoutUserInput>
  }

  export type ImportTemplateUpdateManyWithWhereWithoutUserInput = {
    where: ImportTemplateScalarWhereInput
    data: XOR<ImportTemplateUpdateManyMutationInput, ImportTemplateUncheckedUpdateManyWithoutUserInput>
  }

  export type ImportTemplateScalarWhereInput = {
    AND?: ImportTemplateScalarWhereInput | ImportTemplateScalarWhereInput[]
    OR?: ImportTemplateScalarWhereInput[]
    NOT?: ImportTemplateScalarWhereInput | ImportTemplateScalarWhereInput[]
    id?: IntFilter<"ImportTemplate"> | number
    userId?: IntFilter<"ImportTemplate"> | number
    name?: StringFilter<"ImportTemplate"> | string
    dateColumn?: IntFilter<"ImportTemplate"> | number
    descriptionColumn?: IntFilter<"ImportTemplate"> | number
    bankAccountColumn?: IntFilter<"ImportTemplate"> | number
    amountColumn?: IntNullableFilter<"ImportTemplate"> | number | null
    creditColumn?: IntNullableFilter<"ImportTemplate"> | number | null
    debitColumn?: IntNullableFilter<"ImportTemplate"> | number | null
    hasSingleAmountColumn?: BoolFilter<"ImportTemplate"> | boolean
    dateFormat?: StringFilter<"ImportTemplate"> | string
    excludePatterns?: StringNullableListFilter<"ImportTemplate">
    createdAt?: DateTimeFilter<"ImportTemplate"> | Date | string
    updatedAt?: DateTimeFilter<"ImportTemplate"> | Date | string
  }

  export type TransactionMatchUpsertWithWhereUniqueWithoutUserInput = {
    where: TransactionMatchWhereUniqueInput
    update: XOR<TransactionMatchUpdateWithoutUserInput, TransactionMatchUncheckedUpdateWithoutUserInput>
    create: XOR<TransactionMatchCreateWithoutUserInput, TransactionMatchUncheckedCreateWithoutUserInput>
  }

  export type TransactionMatchUpdateWithWhereUniqueWithoutUserInput = {
    where: TransactionMatchWhereUniqueInput
    data: XOR<TransactionMatchUpdateWithoutUserInput, TransactionMatchUncheckedUpdateWithoutUserInput>
  }

  export type TransactionMatchUpdateManyWithWhereWithoutUserInput = {
    where: TransactionMatchScalarWhereInput
    data: XOR<TransactionMatchUpdateManyMutationInput, TransactionMatchUncheckedUpdateManyWithoutUserInput>
  }

  export type TransactionMatchScalarWhereInput = {
    AND?: TransactionMatchScalarWhereInput | TransactionMatchScalarWhereInput[]
    OR?: TransactionMatchScalarWhereInput[]
    NOT?: TransactionMatchScalarWhereInput | TransactionMatchScalarWhereInput[]
    id?: IntFilter<"TransactionMatch"> | number
    userId?: IntFilter<"TransactionMatch"> | number
    categoryId?: IntFilter<"TransactionMatch"> | number
    words?: StringFilter<"TransactionMatch"> | string
    createdAt?: DateTimeFilter<"TransactionMatch"> | Date | string
    updatedAt?: DateTimeFilter<"TransactionMatch"> | Date | string
  }

  export type TransactionUpsertWithWhereUniqueWithoutUserInput = {
    where: TransactionWhereUniqueInput
    update: XOR<TransactionUpdateWithoutUserInput, TransactionUncheckedUpdateWithoutUserInput>
    create: XOR<TransactionCreateWithoutUserInput, TransactionUncheckedCreateWithoutUserInput>
  }

  export type TransactionUpdateWithWhereUniqueWithoutUserInput = {
    where: TransactionWhereUniqueInput
    data: XOR<TransactionUpdateWithoutUserInput, TransactionUncheckedUpdateWithoutUserInput>
  }

  export type TransactionUpdateManyWithWhereWithoutUserInput = {
    where: TransactionScalarWhereInput
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyWithoutUserInput>
  }

  export type TransactionScalarWhereInput = {
    AND?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
    OR?: TransactionScalarWhereInput[]
    NOT?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
    id?: IntFilter<"Transaction"> | number
    userId?: IntFilter<"Transaction"> | number
    transactionDate?: DateTimeFilter<"Transaction"> | Date | string
    value?: DecimalFilter<"Transaction"> | Decimal | DecimalJsLike | number | string
    currency?: StringFilter<"Transaction"> | string
    description?: StringFilter<"Transaction"> | string
    matchKey?: StringFilter<"Transaction"> | string
    bankAccount?: StringFilter<"Transaction"> | string
    templateId?: IntFilter<"Transaction"> | number
    matchId?: IntFilter<"Transaction"> | number
    createdAt?: DateTimeFilter<"Transaction"> | Date | string
    updatedAt?: DateTimeFilter<"Transaction"> | Date | string
  }

  export type UserAccountCreateWithoutTransactionGroupsInput = {
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionCategories?: TransactionCategoryCreateNestedManyWithoutUserInput
    importTemplates?: ImportTemplateCreateNestedManyWithoutUserInput
    transactionMatches?: TransactionMatchCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
  }

  export type UserAccountUncheckedCreateWithoutTransactionGroupsInput = {
    id?: number
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionCategories?: TransactionCategoryUncheckedCreateNestedManyWithoutUserInput
    importTemplates?: ImportTemplateUncheckedCreateNestedManyWithoutUserInput
    transactionMatches?: TransactionMatchUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserAccountCreateOrConnectWithoutTransactionGroupsInput = {
    where: UserAccountWhereUniqueInput
    create: XOR<UserAccountCreateWithoutTransactionGroupsInput, UserAccountUncheckedCreateWithoutTransactionGroupsInput>
  }

  export type TransactionCategoryCreateWithoutGroupInput = {
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionCategoriesInput
    matches?: TransactionMatchCreateNestedManyWithoutCategoryInput
  }

  export type TransactionCategoryUncheckedCreateWithoutGroupInput = {
    id?: number
    userId: number
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    matches?: TransactionMatchUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type TransactionCategoryCreateOrConnectWithoutGroupInput = {
    where: TransactionCategoryWhereUniqueInput
    create: XOR<TransactionCategoryCreateWithoutGroupInput, TransactionCategoryUncheckedCreateWithoutGroupInput>
  }

  export type TransactionCategoryCreateManyGroupInputEnvelope = {
    data: TransactionCategoryCreateManyGroupInput | TransactionCategoryCreateManyGroupInput[]
    skipDuplicates?: boolean
  }

  export type UserAccountUpsertWithoutTransactionGroupsInput = {
    update: XOR<UserAccountUpdateWithoutTransactionGroupsInput, UserAccountUncheckedUpdateWithoutTransactionGroupsInput>
    create: XOR<UserAccountCreateWithoutTransactionGroupsInput, UserAccountUncheckedCreateWithoutTransactionGroupsInput>
    where?: UserAccountWhereInput
  }

  export type UserAccountUpdateToOneWithWhereWithoutTransactionGroupsInput = {
    where?: UserAccountWhereInput
    data: XOR<UserAccountUpdateWithoutTransactionGroupsInput, UserAccountUncheckedUpdateWithoutTransactionGroupsInput>
  }

  export type UserAccountUpdateWithoutTransactionGroupsInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionCategories?: TransactionCategoryUpdateManyWithoutUserNestedInput
    importTemplates?: ImportTemplateUpdateManyWithoutUserNestedInput
    transactionMatches?: TransactionMatchUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
  }

  export type UserAccountUncheckedUpdateWithoutTransactionGroupsInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionCategories?: TransactionCategoryUncheckedUpdateManyWithoutUserNestedInput
    importTemplates?: ImportTemplateUncheckedUpdateManyWithoutUserNestedInput
    transactionMatches?: TransactionMatchUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type TransactionCategoryUpsertWithWhereUniqueWithoutGroupInput = {
    where: TransactionCategoryWhereUniqueInput
    update: XOR<TransactionCategoryUpdateWithoutGroupInput, TransactionCategoryUncheckedUpdateWithoutGroupInput>
    create: XOR<TransactionCategoryCreateWithoutGroupInput, TransactionCategoryUncheckedCreateWithoutGroupInput>
  }

  export type TransactionCategoryUpdateWithWhereUniqueWithoutGroupInput = {
    where: TransactionCategoryWhereUniqueInput
    data: XOR<TransactionCategoryUpdateWithoutGroupInput, TransactionCategoryUncheckedUpdateWithoutGroupInput>
  }

  export type TransactionCategoryUpdateManyWithWhereWithoutGroupInput = {
    where: TransactionCategoryScalarWhereInput
    data: XOR<TransactionCategoryUpdateManyMutationInput, TransactionCategoryUncheckedUpdateManyWithoutGroupInput>
  }

  export type UserAccountCreateWithoutTransactionCategoriesInput = {
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionGroups?: TransactionGroupCreateNestedManyWithoutUserInput
    importTemplates?: ImportTemplateCreateNestedManyWithoutUserInput
    transactionMatches?: TransactionMatchCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
  }

  export type UserAccountUncheckedCreateWithoutTransactionCategoriesInput = {
    id?: number
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionGroups?: TransactionGroupUncheckedCreateNestedManyWithoutUserInput
    importTemplates?: ImportTemplateUncheckedCreateNestedManyWithoutUserInput
    transactionMatches?: TransactionMatchUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserAccountCreateOrConnectWithoutTransactionCategoriesInput = {
    where: UserAccountWhereUniqueInput
    create: XOR<UserAccountCreateWithoutTransactionCategoriesInput, UserAccountUncheckedCreateWithoutTransactionCategoriesInput>
  }

  export type TransactionGroupCreateWithoutCategoriesInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionGroupsInput
  }

  export type TransactionGroupUncheckedCreateWithoutCategoriesInput = {
    id?: number
    userId: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionGroupCreateOrConnectWithoutCategoriesInput = {
    where: TransactionGroupWhereUniqueInput
    create: XOR<TransactionGroupCreateWithoutCategoriesInput, TransactionGroupUncheckedCreateWithoutCategoriesInput>
  }

  export type TransactionMatchCreateWithoutCategoryInput = {
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionMatchesInput
    transactions?: TransactionCreateNestedManyWithoutMatchInput
  }

  export type TransactionMatchUncheckedCreateWithoutCategoryInput = {
    id?: number
    userId: number
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: TransactionUncheckedCreateNestedManyWithoutMatchInput
  }

  export type TransactionMatchCreateOrConnectWithoutCategoryInput = {
    where: TransactionMatchWhereUniqueInput
    create: XOR<TransactionMatchCreateWithoutCategoryInput, TransactionMatchUncheckedCreateWithoutCategoryInput>
  }

  export type TransactionMatchCreateManyCategoryInputEnvelope = {
    data: TransactionMatchCreateManyCategoryInput | TransactionMatchCreateManyCategoryInput[]
    skipDuplicates?: boolean
  }

  export type UserAccountUpsertWithoutTransactionCategoriesInput = {
    update: XOR<UserAccountUpdateWithoutTransactionCategoriesInput, UserAccountUncheckedUpdateWithoutTransactionCategoriesInput>
    create: XOR<UserAccountCreateWithoutTransactionCategoriesInput, UserAccountUncheckedCreateWithoutTransactionCategoriesInput>
    where?: UserAccountWhereInput
  }

  export type UserAccountUpdateToOneWithWhereWithoutTransactionCategoriesInput = {
    where?: UserAccountWhereInput
    data: XOR<UserAccountUpdateWithoutTransactionCategoriesInput, UserAccountUncheckedUpdateWithoutTransactionCategoriesInput>
  }

  export type UserAccountUpdateWithoutTransactionCategoriesInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionGroups?: TransactionGroupUpdateManyWithoutUserNestedInput
    importTemplates?: ImportTemplateUpdateManyWithoutUserNestedInput
    transactionMatches?: TransactionMatchUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
  }

  export type UserAccountUncheckedUpdateWithoutTransactionCategoriesInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionGroups?: TransactionGroupUncheckedUpdateManyWithoutUserNestedInput
    importTemplates?: ImportTemplateUncheckedUpdateManyWithoutUserNestedInput
    transactionMatches?: TransactionMatchUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type TransactionGroupUpsertWithoutCategoriesInput = {
    update: XOR<TransactionGroupUpdateWithoutCategoriesInput, TransactionGroupUncheckedUpdateWithoutCategoriesInput>
    create: XOR<TransactionGroupCreateWithoutCategoriesInput, TransactionGroupUncheckedCreateWithoutCategoriesInput>
    where?: TransactionGroupWhereInput
  }

  export type TransactionGroupUpdateToOneWithWhereWithoutCategoriesInput = {
    where?: TransactionGroupWhereInput
    data: XOR<TransactionGroupUpdateWithoutCategoriesInput, TransactionGroupUncheckedUpdateWithoutCategoriesInput>
  }

  export type TransactionGroupUpdateWithoutCategoriesInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionGroupsNestedInput
  }

  export type TransactionGroupUncheckedUpdateWithoutCategoriesInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionMatchUpsertWithWhereUniqueWithoutCategoryInput = {
    where: TransactionMatchWhereUniqueInput
    update: XOR<TransactionMatchUpdateWithoutCategoryInput, TransactionMatchUncheckedUpdateWithoutCategoryInput>
    create: XOR<TransactionMatchCreateWithoutCategoryInput, TransactionMatchUncheckedCreateWithoutCategoryInput>
  }

  export type TransactionMatchUpdateWithWhereUniqueWithoutCategoryInput = {
    where: TransactionMatchWhereUniqueInput
    data: XOR<TransactionMatchUpdateWithoutCategoryInput, TransactionMatchUncheckedUpdateWithoutCategoryInput>
  }

  export type TransactionMatchUpdateManyWithWhereWithoutCategoryInput = {
    where: TransactionMatchScalarWhereInput
    data: XOR<TransactionMatchUpdateManyMutationInput, TransactionMatchUncheckedUpdateManyWithoutCategoryInput>
  }

  export type UserAccountCreateWithoutImportTemplatesInput = {
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionGroups?: TransactionGroupCreateNestedManyWithoutUserInput
    transactionCategories?: TransactionCategoryCreateNestedManyWithoutUserInput
    transactionMatches?: TransactionMatchCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
  }

  export type UserAccountUncheckedCreateWithoutImportTemplatesInput = {
    id?: number
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionGroups?: TransactionGroupUncheckedCreateNestedManyWithoutUserInput
    transactionCategories?: TransactionCategoryUncheckedCreateNestedManyWithoutUserInput
    transactionMatches?: TransactionMatchUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserAccountCreateOrConnectWithoutImportTemplatesInput = {
    where: UserAccountWhereUniqueInput
    create: XOR<UserAccountCreateWithoutImportTemplatesInput, UserAccountUncheckedCreateWithoutImportTemplatesInput>
  }

  export type TransactionCreateWithoutTemplateInput = {
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionsInput
    match: TransactionMatchCreateNestedOneWithoutTransactionsInput
  }

  export type TransactionUncheckedCreateWithoutTemplateInput = {
    id?: number
    userId: number
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    matchId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCreateOrConnectWithoutTemplateInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutTemplateInput, TransactionUncheckedCreateWithoutTemplateInput>
  }

  export type TransactionCreateManyTemplateInputEnvelope = {
    data: TransactionCreateManyTemplateInput | TransactionCreateManyTemplateInput[]
    skipDuplicates?: boolean
  }

  export type UserAccountUpsertWithoutImportTemplatesInput = {
    update: XOR<UserAccountUpdateWithoutImportTemplatesInput, UserAccountUncheckedUpdateWithoutImportTemplatesInput>
    create: XOR<UserAccountCreateWithoutImportTemplatesInput, UserAccountUncheckedCreateWithoutImportTemplatesInput>
    where?: UserAccountWhereInput
  }

  export type UserAccountUpdateToOneWithWhereWithoutImportTemplatesInput = {
    where?: UserAccountWhereInput
    data: XOR<UserAccountUpdateWithoutImportTemplatesInput, UserAccountUncheckedUpdateWithoutImportTemplatesInput>
  }

  export type UserAccountUpdateWithoutImportTemplatesInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionGroups?: TransactionGroupUpdateManyWithoutUserNestedInput
    transactionCategories?: TransactionCategoryUpdateManyWithoutUserNestedInput
    transactionMatches?: TransactionMatchUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
  }

  export type UserAccountUncheckedUpdateWithoutImportTemplatesInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionGroups?: TransactionGroupUncheckedUpdateManyWithoutUserNestedInput
    transactionCategories?: TransactionCategoryUncheckedUpdateManyWithoutUserNestedInput
    transactionMatches?: TransactionMatchUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type TransactionUpsertWithWhereUniqueWithoutTemplateInput = {
    where: TransactionWhereUniqueInput
    update: XOR<TransactionUpdateWithoutTemplateInput, TransactionUncheckedUpdateWithoutTemplateInput>
    create: XOR<TransactionCreateWithoutTemplateInput, TransactionUncheckedCreateWithoutTemplateInput>
  }

  export type TransactionUpdateWithWhereUniqueWithoutTemplateInput = {
    where: TransactionWhereUniqueInput
    data: XOR<TransactionUpdateWithoutTemplateInput, TransactionUncheckedUpdateWithoutTemplateInput>
  }

  export type TransactionUpdateManyWithWhereWithoutTemplateInput = {
    where: TransactionScalarWhereInput
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyWithoutTemplateInput>
  }

  export type UserAccountCreateWithoutTransactionMatchesInput = {
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionGroups?: TransactionGroupCreateNestedManyWithoutUserInput
    transactionCategories?: TransactionCategoryCreateNestedManyWithoutUserInput
    importTemplates?: ImportTemplateCreateNestedManyWithoutUserInput
    transactions?: TransactionCreateNestedManyWithoutUserInput
  }

  export type UserAccountUncheckedCreateWithoutTransactionMatchesInput = {
    id?: number
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionGroups?: TransactionGroupUncheckedCreateNestedManyWithoutUserInput
    transactionCategories?: TransactionCategoryUncheckedCreateNestedManyWithoutUserInput
    importTemplates?: ImportTemplateUncheckedCreateNestedManyWithoutUserInput
    transactions?: TransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserAccountCreateOrConnectWithoutTransactionMatchesInput = {
    where: UserAccountWhereUniqueInput
    create: XOR<UserAccountCreateWithoutTransactionMatchesInput, UserAccountUncheckedCreateWithoutTransactionMatchesInput>
  }

  export type TransactionCategoryCreateWithoutMatchesInput = {
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionCategoriesInput
    group: TransactionGroupCreateNestedOneWithoutCategoriesInput
  }

  export type TransactionCategoryUncheckedCreateWithoutMatchesInput = {
    id?: number
    userId: number
    name: string
    groupId: number
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCategoryCreateOrConnectWithoutMatchesInput = {
    where: TransactionCategoryWhereUniqueInput
    create: XOR<TransactionCategoryCreateWithoutMatchesInput, TransactionCategoryUncheckedCreateWithoutMatchesInput>
  }

  export type TransactionCreateWithoutMatchInput = {
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionsInput
    template: ImportTemplateCreateNestedOneWithoutTransactionsInput
  }

  export type TransactionUncheckedCreateWithoutMatchInput = {
    id?: number
    userId: number
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    templateId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCreateOrConnectWithoutMatchInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutMatchInput, TransactionUncheckedCreateWithoutMatchInput>
  }

  export type TransactionCreateManyMatchInputEnvelope = {
    data: TransactionCreateManyMatchInput | TransactionCreateManyMatchInput[]
    skipDuplicates?: boolean
  }

  export type UserAccountUpsertWithoutTransactionMatchesInput = {
    update: XOR<UserAccountUpdateWithoutTransactionMatchesInput, UserAccountUncheckedUpdateWithoutTransactionMatchesInput>
    create: XOR<UserAccountCreateWithoutTransactionMatchesInput, UserAccountUncheckedCreateWithoutTransactionMatchesInput>
    where?: UserAccountWhereInput
  }

  export type UserAccountUpdateToOneWithWhereWithoutTransactionMatchesInput = {
    where?: UserAccountWhereInput
    data: XOR<UserAccountUpdateWithoutTransactionMatchesInput, UserAccountUncheckedUpdateWithoutTransactionMatchesInput>
  }

  export type UserAccountUpdateWithoutTransactionMatchesInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionGroups?: TransactionGroupUpdateManyWithoutUserNestedInput
    transactionCategories?: TransactionCategoryUpdateManyWithoutUserNestedInput
    importTemplates?: ImportTemplateUpdateManyWithoutUserNestedInput
    transactions?: TransactionUpdateManyWithoutUserNestedInput
  }

  export type UserAccountUncheckedUpdateWithoutTransactionMatchesInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionGroups?: TransactionGroupUncheckedUpdateManyWithoutUserNestedInput
    transactionCategories?: TransactionCategoryUncheckedUpdateManyWithoutUserNestedInput
    importTemplates?: ImportTemplateUncheckedUpdateManyWithoutUserNestedInput
    transactions?: TransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type TransactionCategoryUpsertWithoutMatchesInput = {
    update: XOR<TransactionCategoryUpdateWithoutMatchesInput, TransactionCategoryUncheckedUpdateWithoutMatchesInput>
    create: XOR<TransactionCategoryCreateWithoutMatchesInput, TransactionCategoryUncheckedCreateWithoutMatchesInput>
    where?: TransactionCategoryWhereInput
  }

  export type TransactionCategoryUpdateToOneWithWhereWithoutMatchesInput = {
    where?: TransactionCategoryWhereInput
    data: XOR<TransactionCategoryUpdateWithoutMatchesInput, TransactionCategoryUncheckedUpdateWithoutMatchesInput>
  }

  export type TransactionCategoryUpdateWithoutMatchesInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionCategoriesNestedInput
    group?: TransactionGroupUpdateOneRequiredWithoutCategoriesNestedInput
  }

  export type TransactionCategoryUncheckedUpdateWithoutMatchesInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    groupId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUpsertWithWhereUniqueWithoutMatchInput = {
    where: TransactionWhereUniqueInput
    update: XOR<TransactionUpdateWithoutMatchInput, TransactionUncheckedUpdateWithoutMatchInput>
    create: XOR<TransactionCreateWithoutMatchInput, TransactionUncheckedCreateWithoutMatchInput>
  }

  export type TransactionUpdateWithWhereUniqueWithoutMatchInput = {
    where: TransactionWhereUniqueInput
    data: XOR<TransactionUpdateWithoutMatchInput, TransactionUncheckedUpdateWithoutMatchInput>
  }

  export type TransactionUpdateManyWithWhereWithoutMatchInput = {
    where: TransactionScalarWhereInput
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyWithoutMatchInput>
  }

  export type UserAccountCreateWithoutTransactionsInput = {
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionGroups?: TransactionGroupCreateNestedManyWithoutUserInput
    transactionCategories?: TransactionCategoryCreateNestedManyWithoutUserInput
    importTemplates?: ImportTemplateCreateNestedManyWithoutUserInput
    transactionMatches?: TransactionMatchCreateNestedManyWithoutUserInput
  }

  export type UserAccountUncheckedCreateWithoutTransactionsInput = {
    id?: number
    firstName: string
    lastName: string
    email: string
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionGroups?: TransactionGroupUncheckedCreateNestedManyWithoutUserInput
    transactionCategories?: TransactionCategoryUncheckedCreateNestedManyWithoutUserInput
    importTemplates?: ImportTemplateUncheckedCreateNestedManyWithoutUserInput
    transactionMatches?: TransactionMatchUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserAccountCreateOrConnectWithoutTransactionsInput = {
    where: UserAccountWhereUniqueInput
    create: XOR<UserAccountCreateWithoutTransactionsInput, UserAccountUncheckedCreateWithoutTransactionsInput>
  }

  export type ImportTemplateCreateWithoutTransactionsInput = {
    name: string
    dateColumn: number
    descriptionColumn: number
    bankAccountColumn: number
    amountColumn?: number | null
    creditColumn?: number | null
    debitColumn?: number | null
    hasSingleAmountColumn: boolean
    dateFormat: string
    excludePatterns?: ImportTemplateCreateexcludePatternsInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutImportTemplatesInput
  }

  export type ImportTemplateUncheckedCreateWithoutTransactionsInput = {
    id?: number
    userId: number
    name: string
    dateColumn: number
    descriptionColumn: number
    bankAccountColumn: number
    amountColumn?: number | null
    creditColumn?: number | null
    debitColumn?: number | null
    hasSingleAmountColumn: boolean
    dateFormat: string
    excludePatterns?: ImportTemplateCreateexcludePatternsInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ImportTemplateCreateOrConnectWithoutTransactionsInput = {
    where: ImportTemplateWhereUniqueInput
    create: XOR<ImportTemplateCreateWithoutTransactionsInput, ImportTemplateUncheckedCreateWithoutTransactionsInput>
  }

  export type TransactionMatchCreateWithoutTransactionsInput = {
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserAccountCreateNestedOneWithoutTransactionMatchesInput
    category: TransactionCategoryCreateNestedOneWithoutMatchesInput
  }

  export type TransactionMatchUncheckedCreateWithoutTransactionsInput = {
    id?: number
    userId: number
    categoryId: number
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionMatchCreateOrConnectWithoutTransactionsInput = {
    where: TransactionMatchWhereUniqueInput
    create: XOR<TransactionMatchCreateWithoutTransactionsInput, TransactionMatchUncheckedCreateWithoutTransactionsInput>
  }

  export type UserAccountUpsertWithoutTransactionsInput = {
    update: XOR<UserAccountUpdateWithoutTransactionsInput, UserAccountUncheckedUpdateWithoutTransactionsInput>
    create: XOR<UserAccountCreateWithoutTransactionsInput, UserAccountUncheckedCreateWithoutTransactionsInput>
    where?: UserAccountWhereInput
  }

  export type UserAccountUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: UserAccountWhereInput
    data: XOR<UserAccountUpdateWithoutTransactionsInput, UserAccountUncheckedUpdateWithoutTransactionsInput>
  }

  export type UserAccountUpdateWithoutTransactionsInput = {
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionGroups?: TransactionGroupUpdateManyWithoutUserNestedInput
    transactionCategories?: TransactionCategoryUpdateManyWithoutUserNestedInput
    importTemplates?: ImportTemplateUpdateManyWithoutUserNestedInput
    transactionMatches?: TransactionMatchUpdateManyWithoutUserNestedInput
  }

  export type UserAccountUncheckedUpdateWithoutTransactionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionGroups?: TransactionGroupUncheckedUpdateManyWithoutUserNestedInput
    transactionCategories?: TransactionCategoryUncheckedUpdateManyWithoutUserNestedInput
    importTemplates?: ImportTemplateUncheckedUpdateManyWithoutUserNestedInput
    transactionMatches?: TransactionMatchUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ImportTemplateUpsertWithoutTransactionsInput = {
    update: XOR<ImportTemplateUpdateWithoutTransactionsInput, ImportTemplateUncheckedUpdateWithoutTransactionsInput>
    create: XOR<ImportTemplateCreateWithoutTransactionsInput, ImportTemplateUncheckedCreateWithoutTransactionsInput>
    where?: ImportTemplateWhereInput
  }

  export type ImportTemplateUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: ImportTemplateWhereInput
    data: XOR<ImportTemplateUpdateWithoutTransactionsInput, ImportTemplateUncheckedUpdateWithoutTransactionsInput>
  }

  export type ImportTemplateUpdateWithoutTransactionsInput = {
    name?: StringFieldUpdateOperationsInput | string
    dateColumn?: IntFieldUpdateOperationsInput | number
    descriptionColumn?: IntFieldUpdateOperationsInput | number
    bankAccountColumn?: IntFieldUpdateOperationsInput | number
    amountColumn?: NullableIntFieldUpdateOperationsInput | number | null
    creditColumn?: NullableIntFieldUpdateOperationsInput | number | null
    debitColumn?: NullableIntFieldUpdateOperationsInput | number | null
    hasSingleAmountColumn?: BoolFieldUpdateOperationsInput | boolean
    dateFormat?: StringFieldUpdateOperationsInput | string
    excludePatterns?: ImportTemplateUpdateexcludePatternsInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutImportTemplatesNestedInput
  }

  export type ImportTemplateUncheckedUpdateWithoutTransactionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    dateColumn?: IntFieldUpdateOperationsInput | number
    descriptionColumn?: IntFieldUpdateOperationsInput | number
    bankAccountColumn?: IntFieldUpdateOperationsInput | number
    amountColumn?: NullableIntFieldUpdateOperationsInput | number | null
    creditColumn?: NullableIntFieldUpdateOperationsInput | number | null
    debitColumn?: NullableIntFieldUpdateOperationsInput | number | null
    hasSingleAmountColumn?: BoolFieldUpdateOperationsInput | boolean
    dateFormat?: StringFieldUpdateOperationsInput | string
    excludePatterns?: ImportTemplateUpdateexcludePatternsInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionMatchUpsertWithoutTransactionsInput = {
    update: XOR<TransactionMatchUpdateWithoutTransactionsInput, TransactionMatchUncheckedUpdateWithoutTransactionsInput>
    create: XOR<TransactionMatchCreateWithoutTransactionsInput, TransactionMatchUncheckedCreateWithoutTransactionsInput>
    where?: TransactionMatchWhereInput
  }

  export type TransactionMatchUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: TransactionMatchWhereInput
    data: XOR<TransactionMatchUpdateWithoutTransactionsInput, TransactionMatchUncheckedUpdateWithoutTransactionsInput>
  }

  export type TransactionMatchUpdateWithoutTransactionsInput = {
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionMatchesNestedInput
    category?: TransactionCategoryUpdateOneRequiredWithoutMatchesNestedInput
  }

  export type TransactionMatchUncheckedUpdateWithoutTransactionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionGroupCreateManyUserInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCategoryCreateManyUserInput = {
    id?: number
    name: string
    groupId: number
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ImportTemplateCreateManyUserInput = {
    id?: number
    name: string
    dateColumn: number
    descriptionColumn: number
    bankAccountColumn: number
    amountColumn?: number | null
    creditColumn?: number | null
    debitColumn?: number | null
    hasSingleAmountColumn: boolean
    dateFormat: string
    excludePatterns?: ImportTemplateCreateexcludePatternsInput | string[]
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionMatchCreateManyUserInput = {
    id?: number
    categoryId: number
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCreateManyUserInput = {
    id?: number
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    templateId: number
    matchId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionGroupUpdateWithoutUserInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categories?: TransactionCategoryUpdateManyWithoutGroupNestedInput
  }

  export type TransactionGroupUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categories?: TransactionCategoryUncheckedUpdateManyWithoutGroupNestedInput
  }

  export type TransactionGroupUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCategoryUpdateWithoutUserInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    group?: TransactionGroupUpdateOneRequiredWithoutCategoriesNestedInput
    matches?: TransactionMatchUpdateManyWithoutCategoryNestedInput
  }

  export type TransactionCategoryUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    groupId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    matches?: TransactionMatchUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type TransactionCategoryUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    groupId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ImportTemplateUpdateWithoutUserInput = {
    name?: StringFieldUpdateOperationsInput | string
    dateColumn?: IntFieldUpdateOperationsInput | number
    descriptionColumn?: IntFieldUpdateOperationsInput | number
    bankAccountColumn?: IntFieldUpdateOperationsInput | number
    amountColumn?: NullableIntFieldUpdateOperationsInput | number | null
    creditColumn?: NullableIntFieldUpdateOperationsInput | number | null
    debitColumn?: NullableIntFieldUpdateOperationsInput | number | null
    hasSingleAmountColumn?: BoolFieldUpdateOperationsInput | boolean
    dateFormat?: StringFieldUpdateOperationsInput | string
    excludePatterns?: ImportTemplateUpdateexcludePatternsInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: TransactionUpdateManyWithoutTemplateNestedInput
  }

  export type ImportTemplateUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    dateColumn?: IntFieldUpdateOperationsInput | number
    descriptionColumn?: IntFieldUpdateOperationsInput | number
    bankAccountColumn?: IntFieldUpdateOperationsInput | number
    amountColumn?: NullableIntFieldUpdateOperationsInput | number | null
    creditColumn?: NullableIntFieldUpdateOperationsInput | number | null
    debitColumn?: NullableIntFieldUpdateOperationsInput | number | null
    hasSingleAmountColumn?: BoolFieldUpdateOperationsInput | boolean
    dateFormat?: StringFieldUpdateOperationsInput | string
    excludePatterns?: ImportTemplateUpdateexcludePatternsInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: TransactionUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type ImportTemplateUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    dateColumn?: IntFieldUpdateOperationsInput | number
    descriptionColumn?: IntFieldUpdateOperationsInput | number
    bankAccountColumn?: IntFieldUpdateOperationsInput | number
    amountColumn?: NullableIntFieldUpdateOperationsInput | number | null
    creditColumn?: NullableIntFieldUpdateOperationsInput | number | null
    debitColumn?: NullableIntFieldUpdateOperationsInput | number | null
    hasSingleAmountColumn?: BoolFieldUpdateOperationsInput | boolean
    dateFormat?: StringFieldUpdateOperationsInput | string
    excludePatterns?: ImportTemplateUpdateexcludePatternsInput | string[]
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionMatchUpdateWithoutUserInput = {
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: TransactionCategoryUpdateOneRequiredWithoutMatchesNestedInput
    transactions?: TransactionUpdateManyWithoutMatchNestedInput
  }

  export type TransactionMatchUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: TransactionUncheckedUpdateManyWithoutMatchNestedInput
  }

  export type TransactionMatchUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUpdateWithoutUserInput = {
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    template?: ImportTemplateUpdateOneRequiredWithoutTransactionsNestedInput
    match?: TransactionMatchUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type TransactionUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    templateId?: IntFieldUpdateOperationsInput | number
    matchId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    templateId?: IntFieldUpdateOperationsInput | number
    matchId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCategoryCreateManyGroupInput = {
    id?: number
    userId: number
    name: string
    type: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionCategoryUpdateWithoutGroupInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionCategoriesNestedInput
    matches?: TransactionMatchUpdateManyWithoutCategoryNestedInput
  }

  export type TransactionCategoryUncheckedUpdateWithoutGroupInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    matches?: TransactionMatchUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type TransactionCategoryUncheckedUpdateManyWithoutGroupInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionMatchCreateManyCategoryInput = {
    id?: number
    userId: number
    words: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionMatchUpdateWithoutCategoryInput = {
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionMatchesNestedInput
    transactions?: TransactionUpdateManyWithoutMatchNestedInput
  }

  export type TransactionMatchUncheckedUpdateWithoutCategoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: TransactionUncheckedUpdateManyWithoutMatchNestedInput
  }

  export type TransactionMatchUncheckedUpdateManyWithoutCategoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    words?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCreateManyTemplateInput = {
    id?: number
    userId: number
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    matchId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionUpdateWithoutTemplateInput = {
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionsNestedInput
    match?: TransactionMatchUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type TransactionUncheckedUpdateWithoutTemplateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    matchId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUncheckedUpdateManyWithoutTemplateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    matchId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCreateManyMatchInput = {
    id?: number
    userId: number
    transactionDate: Date | string
    value: Decimal | DecimalJsLike | number | string
    currency: string
    description: string
    matchKey: string
    bankAccount: string
    templateId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TransactionUpdateWithoutMatchInput = {
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserAccountUpdateOneRequiredWithoutTransactionsNestedInput
    template?: ImportTemplateUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type TransactionUncheckedUpdateWithoutMatchInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    templateId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUncheckedUpdateManyWithoutMatchInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    value?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    currency?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    matchKey?: StringFieldUpdateOperationsInput | string
    bankAccount?: StringFieldUpdateOperationsInput | string
    templateId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}