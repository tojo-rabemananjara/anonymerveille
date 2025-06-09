import { defineField, defineType } from "sanity";

export default defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroSection",
      title: "Hero Section",
      type: "object",
      fields: [
        { name: "title", type: "string", title: "Hero Title" },
        { name: "subtitle", type: "text", title: "Hero Subtitle", rows: 2 },
        {
          name: "backgroundImage",
          type: "image",
          title: "Background Image",
          options: { hotspot: true },
          fields: [{ name: "alt", type: "string", title: "Alternative text" }],
        },
        {
          name: "ctaButton",
          type: "object",
          title: "Call to Action Button",
          fields: [
            { name: "text", type: "string", title: "Button Text" },
            { name: "link", type: "string", title: "Button Link" },
          ],
        },
      ],
    }),
    defineField({
      name: "featuredProducts",
      title: "Featured Products",
      type: "object",
      fields: [
        { name: "title", type: "string", title: "Section Title" },
        { name: "subtitle", type: "text", title: "Section Subtitle", rows: 2 },
        {
          name: "products",
          type: "array",
          title: "Products",
          of: [{ type: "reference", to: [{ type: "product" }] }],
          validation: (Rule) => Rule.max(8),
        },
      ],
    }),
    defineField({
      name: "featuredCategories",
      title: "Featured Categories",
      type: "object",
      fields: [
        { name: "title", type: "string", title: "Section Title" },
        { name: "subtitle", type: "text", title: "Section Subtitle", rows: 2 },
        {
          name: "categories",
          type: "array",
          title: "Categories",
          of: [{ type: "reference", to: [{ type: "category" }] }],
          validation: (Rule) => Rule.max(6),
        },
      ],
    }),
    defineField({
      name: "promotionalBanners",
      title: "Promotional Banners",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string", title: "Banner Title" },
            {
              name: "subtitle",
              type: "text",
              title: "Banner Subtitle",
              rows: 2,
            },
            {
              name: "image",
              type: "image",
              title: "Banner Image",
              options: { hotspot: true },
              fields: [
                { name: "alt", type: "string", title: "Alternative text" },
              ],
            },
            { name: "link", type: "string", title: "Banner Link" },
            {
              name: "buttonText",
              type: "string",
              title: "Button Text",
              initialValue: "Shop Now",
            },
            {
              name: "backgroundColor",
              type: "string",
              title: "Background Color",
              description: "Hex color code (e.g., #f0f0f0)",
            },
          ],
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: "testimonials",
      title: "Customer Testimonials",
      type: "object",
      fields: [
        { name: "title", type: "string", title: "Section Title" },
        {
          name: "testimonials",
          type: "array",
          title: "Testimonials",
          of: [
            {
              type: "object",
              fields: [
                { name: "name", type: "string", title: "Customer Name" },
                { name: "review", type: "text", title: "Review Text", rows: 3 },
                {
                  name: "rating",
                  type: "number",
                  title: "Rating (1-5)",
                  validation: (Rule) => Rule.min(1).max(5),
                },
                {
                  name: "image",
                  type: "image",
                  title: "Customer Photo",
                  options: { hotspot: true },
                },
                { name: "location", type: "string", title: "Location" },
              ],
            },
          ],
          validation: (Rule) => Rule.max(6),
        },
      ],
    }),
    defineField({
      name: "newsletter",
      title: "Newsletter Section",
      type: "object",
      fields: [
        { name: "title", type: "string", title: "Section Title" },
        { name: "subtitle", type: "text", title: "Section Subtitle", rows: 2 },
        { name: "placeholder", type: "string", title: "Email Placeholder" },
        { name: "buttonText", type: "string", title: "Button Text" },
        {
          name: "backgroundImage",
          type: "image",
          title: "Background Image",
          options: { hotspot: true },
        },
      ],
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
  ],
  preview: {
    select: {
      title: "title",
      media: "heroSection.backgroundImage",
    },
    prepare(selection) {
      const { title, media } = selection;
      return {
        title: title || "Homepage",
        media: media,
      };
    },
  },
});
