import { defineField, defineType } from "sanity";

export default defineType({
  name: "collection",
  title: "Collection",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Collection Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      rows: 3,
      description: "Brief description for collection cards",
    }),
    defineField({
      name: "image",
      title: "Collection Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative text",
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "products",
      title: "Products",
      type: "array",
      of: [{ type: "reference", to: [{ type: "product" }] }],
      description: "Products in this collection",
    }),
    defineField({
      name: "automaticProducts",
      title: "Automatic Product Selection",
      type: "object",
      description: "Automatically include products based on criteria",
      fields: [
        {
          name: "enabled",
          type: "boolean",
          title: "Enable Automatic Selection",
          initialValue: false,
        },
        {
          name: "categories",
          type: "array",
          title: "Include Categories",
          of: [{ type: "reference", to: [{ type: "category" }] }],
        },
        {
          name: "brands",
          type: "array",
          title: "Include Brands",
          of: [{ type: "reference", to: [{ type: "brand" }] }],
        },
        {
          name: "tags",
          type: "array",
          title: "Include Tags",
          of: [{ type: "string" }],
        },
        {
          name: "priceRange",
          type: "object",
          title: "Price Range",
          fields: [
            { name: "min", type: "number", title: "Minimum Price" },
            { name: "max", type: "number", title: "Maximum Price" },
          ],
        },
        {
          name: "conditions",
          type: "array",
          title: "Additional Conditions",
          of: [
            {
              type: "string",
              options: {
                list: [
                  { title: "Is Bestseller", value: "isBestseller" },
                  { title: "Is New Arrival", value: "isNewArrival" },
                  { title: "Is on Sale", value: "isSale" },
                  { title: "Is Featured", value: "isFeatured" },
                ],
              },
            },
          ],
        },
      ],
    }),
    defineField({
      name: "isActive",
      title: "Is Active",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "isFeatured",
      title: "Is Featured",
      type: "boolean",
      initialValue: false,
      description: "Show on homepage and featured sections",
    }),
    defineField({
      name: "sortOrder",
      title: "Sort Order",
      type: "number",
      initialValue: 0,
      description: "Lower numbers appear first",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      description: "Title for search engines (max 60 characters)",
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 3,
      description: "Description for search engines (max 160 characters)",
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "image",
      isActive: "isActive",
      isFeatured: "isFeatured",
    },
    prepare(selection) {
      const { title, media, isActive, isFeatured } = selection;
      return {
        title: title,
        subtitle:
          `${isFeatured ? "Featured" : ""} ${!isActive ? "(Inactive)" : ""}`.trim(),
        media: media,
      };
    },
  },
  orderings: [
    {
      title: "Sort Order",
      name: "sortOrder",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
    {
      title: "Title A-Z",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
    {
      title: "Newest First",
      name: "publishedDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
});
