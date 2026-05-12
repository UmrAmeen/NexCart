import {
  pgTable,
  bigint,
  foreignKey,
  text,
  integer,
  customType,
  serial,
  numeric,
  uuid,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

const bytea = customType<{ data: Buffer }>({
  dataType() {
    return "bytea";
  },
});

export const images = pgTable("images", {
  id: bigint("id", { mode: "number" })
    .primaryKey()
    .generatedByDefaultAsIdentity({
      name: "images_id_seq",
      startWith: 1,
      increment: 1,
      minValue: 1,
      maxValue: 100000,
      cache: 1,
    }),

  imageType: text("image_type").notNull(),

  image: bytea("image"),
});

export const category = pgTable(
  "category",
  {
    id: bigint("id", { mode: "number" })
      .primaryKey()
      .generatedByDefaultAsIdentity({
        name: "category_id_seq",
        startWith: 1,
        increment: 1,
        minValue: 1,
        maxValue: 10000,
        cache: 1,
      }),

    name: text("name").notNull(),

    parentId: bigint("parent_id", { mode: "number" }),

    imageId: bigint("image_id", { mode: "number" }),

    slug: text("slug"),
  },
  (table) => [
    foreignKey({
      columns: [table.imageId],
      foreignColumns: [images.id],
      name: "category_image_fk",
    }),
  ],
);

export const products = pgTable(
  "products",
  {
    id: bigint("id", { mode: "number" })
      .primaryKey()
      .generatedByDefaultAsIdentity({
        name: "products_id_seq",
        startWith: 1,
        increment: 1,
        minValue: 1,
        maxValue: 10000,
        cache: 1,
      }),

    name: text("name").notNull(),

    imageId: bigint("image_id", { mode: "number" }),

    categoryId: bigint("category_id", { mode: "number" }),

    price: numeric("price"),

    description: text("description"),

    slug: text("slug"),
  },
  (table) => [
    foreignKey({
      columns: [table.imageId],
      foreignColumns: [images.id],
      name: "products_image_fk",
    }),

    foreignKey({
      columns: [table.categoryId],
      foreignColumns: [category.id],
      name: "products_category_fk",
    }),
  ],
);

export const cart = pgTable(
  "cart",
  {
    id: bigint("id", { mode: "number" })
      .primaryKey()
      .generatedByDefaultAsIdentity({
        name: "cart_id_seq",
        startWith: 1,
        increment: 1,
        minValue: 1,
        maxValue: 10000,
        cache: 1,
      }),

    productId: bigint("product_id", { mode: "number" }).notNull(),

    quantity: bigint("quantity", { mode: "number" }),

    userId: uuid("userId").notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.productId],
      foreignColumns: [products.id],
      name: "cart_product_fk",
    }),
  ],
);

export const user = pgTable("user", {
  id: bigint("id", { mode: "number" })
    .primaryKey()
    .generatedByDefaultAsIdentity(),

  authId: uuid("auth_id").unique(),

  name: text("name").notNull(),

  email: text("email"),

  password: text("password"),
});

export const orders = pgTable(
  "orders",
  {
    id: serial("id").primaryKey(),

    productId: bigint("product_id", { mode: "number" }).notNull(),

    quantity: integer("quantity").notNull(),

    totalPrice: numeric("total_price").notNull(),

    userId: uuid("user_id").notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.productId],
      foreignColumns: [products.id],
      name: "orders_product_fk",
    }),
  ],
);

export const checkoutSessions = pgTable("checkout_sessions", {
  id: serial("id").primaryKey(),

  userId: uuid("userId").notNull(),

  fullName: text("full_name").notNull(),

  address: text("address").notNull(),

  postcode: text("postcode").notNull(),

  phone: text("phone").notNull(),

  createdAt: integer("created_at").default(
    sql`EXTRACT(EPOCH FROM NOW())::int`
  ),
});