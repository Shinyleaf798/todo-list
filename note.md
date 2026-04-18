# 技术功能学习笔记

## NestJS

### `app.module.ts`

整个 NestJS 应用的入口模块。

作用：

- 注册 GraphQL。
- 注册业务模块，例如 `TodoModule`。
- 配置 GraphQL schema 文件位置。

### `todo.module.ts`

Todo 功能模块。

作用：

- 把 `resolver`、`service`、`PrismaService` 组合起来。
- 告诉 NestJS 这个功能需要哪些依赖。

### `todo.resolver.ts`

GraphQL 请求入口。

作用：

- 接收前端发来的 query / mutation。
- 调用 `service`。
- 把结果返回给 GraphQL。

### `todo.service.ts`

业务逻辑层。

作用：

- 处理具体业务逻辑。
- 调用 Prisma 做数据库 CRUD。
- 处理数据不存在、更新、删除等情况。

### Module / Resolver / Service

```text
module   = 注册和组织功能
resolver = 接收 GraphQL 请求
service  = 处理业务逻辑和数据库操作
```

## GraphQL
GraphQL = 定义前端可以怎么请求数据 + 接收请求并返回数据

### `todo.graphql`

GraphQL schema-first 的核心文件。

作用：

- 定义 API 长什么样。
- 定义 `Query`。
- 定义 `Mutation`。
- 定义 `Todo`、`Tag` 等类型。
- 定义新增、更新时使用的 input。

### Schema-First Approach

意思是：

```text
先写 GraphQL schema，再写 resolver 代码。
```

也就是先定义 API 结构，再实现 API 背后的逻辑。

### GraphQL 文件和 resolver 的关系

```text
todo.graphql      定义 API 名字、参数、返回类型
todo.resolver.ts  实现这些 API
todo.service.ts   处理真正的业务逻辑
```

### `type Query`

`type Query` 定义前端可以读取哪些数据。

```graphql
type Query {
  todos: [Todo!]!
  todo(id: Int!): Todo
  tags: [Tag!]!
}
```

作用：

- `todos`：查询所有 todo，返回 Todo 数组。
- `todo(id: Int!)`：根据 id 查询单个 todo，`id` 必填。
- `tags`：查询所有 tag，返回 Tag 数组。

`!` 的意思：

```text
id: Int!     = id 必须传
[Todo!]!    = 一定返回数组，数组里的每一项都不能是 null
Todo         = 可以返回 Todo，也可以返回 null
```

记忆：

```text
Query = 前端可用的读取接口清单
```

## Prisma
Prisma = 管理数据库结构 + 用 Prisma Client 操作数据库

### `schema.prisma`

Prisma 的数据库模型定义文件。

作用：

- 定义数据库表结构。
- 定义 model。
- 定义字段类型。
- 定义表之间的关系。

### `PrismaService`

NestJS 和 Prisma Client 之间的连接层。

作用：

- 创建 Prisma Client。
- 让 service 可以操作数据库。

### Prisma 的开发阶段

使用：

```text
Prisma CLI + Schema Engine
```

作用：

- 建表。
- 改表。
- 生成 migration。
- 同步数据库结构。

### Prisma 的运行阶段

使用：

```text
Prisma Client
```

作用：

- 程序运行时访问数据库。
- 执行 create / read / update / delete。

### Prisma 相关文件

```text
schema.prisma  = 定义数据库表结构
migration      = 记录数据库结构变化
SQLite dev.db  = 真正保存数据的地方
Prisma Client  = 程序操作数据库的工具
```

## 常用命令

### 生成 Prisma Client

```bash
npx prisma generate
```

作用：

- 根据 `schema.prisma` 生成 Prisma Client。
- 修改 `schema.prisma` 后需要重新执行。

### 创建并应用 migration

```bash
npx prisma migrate dev --name init_todo
```

作用：

- 根据 `schema.prisma` 生成 migration。
- 把数据库结构变化应用到本地数据库。
- `--name` 用来给 migration 命名。

### 应用已有 migration

```bash
npx prisma migrate dev
```

作用：

- 应用已有 migrations。
- 保持数据库结构和 `schema.prisma` 一致。

### 安装 SQLite adapter

```bash
npm install @prisma/adapter-better-sqlite3
```

作用：

- 让 Prisma 连接 SQLite。

## `nest-cli.json`

作用：

- 配置 NestJS 编译行为。
- 把 `.graphql` 文件复制到 `dist`。
- 让编译后的 JavaScript 可以找到 GraphQL schema。

关键配置：

```json
{
  "assets": [
    {
      "include": "**/*.graphql",
      "outDir": "dist/src"
    }
  ],
  "watchAssets": true
}
```

## Next.js / Tailwind

### `globals.css`

全局 CSS 文件。

```css
@import "tailwindcss";
```

作用：

- 引入 Tailwind。
- 让 Tailwind 生成工具类。

### `postcss.config.mjs`

PostCSS 配置文件。

作用：

- 告诉 Next.js 如何处理 CSS。
- 让 Tailwind 可以参与 CSS 编译。

## 错误学习点

### CommonJS 和 ESM 冲突

问题：

```text
Nest 输出 CommonJS
Prisma Client 默认推断成 ESM
Node 加载时出现 exports 和 ESM 冲突
```

解决：

```prisma
generator client {
  provider     = "prisma-client"
  output       = "../generated/prisma"
  moduleFormat = "cjs"
}
```

然后重新执行：

```bash
npx prisma generate
```
