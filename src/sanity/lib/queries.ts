import { groq } from "next-sanity";

// Product queries
export const PRODUCT_QUERY = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    shortDescription,
    images[] {
      asset->,
      alt,
      caption
    },
    price,
    compareAtPrice,
    variants[] {
      title,
      sku,
      price,
      compareAtPrice,
      size,
      color,
      material,
      image {
        asset->,
        alt
      },
      weight,
      barcode
    },
    sizes,
    colors[] {
      name,
      value,
      image {
        asset->
      }
    },
    materials,
    careInstructions,
    tags,
    isActive,
    isBestseller,
    isNewArrival,
    isSale,
    isFeatured,
    categories[]-> {
      _id,
      name,
      slug
    },
    brand-> {
      _id,
      name,
      slug,
      logo {
        asset->
      }
    },
    relatedProducts[]-> {
      _id,
      title,
      slug,
      price,
      compareAtPrice,
      images[0] {
        asset->,
        alt
      },
      isSale
    },
    specifications[] {
      name,
      value
    },
    seoTitle,
    seoDescription,
    publishedAt
  }
`;

export const PRODUCTS_QUERY = groq`
  *[_type == "product" && isActive == true] | order(publishedAt desc) {
    _id,
    title,
    slug,
    shortDescription,
    images[0] {
      asset->,
      alt
    },
    price,
    compareAtPrice,
    sizes,
    colors[] {
      name,
      value
    },
    isActive,
    isBestseller,
    isNewArrival,
    isSale,
    isFeatured,
    categories[]-> {
      _id,
      name,
      slug
    },
    brand-> {
      _id,
      name,
      slug
    },
    publishedAt
  }
`;

export const FEATURED_PRODUCTS_QUERY = groq`
  *[_type == "product" && isActive == true && isFeatured == true] | order(publishedAt desc) [0...8] {
    _id,
    title,
    slug,
    shortDescription,
    images[0] {
      asset->,
      alt
    },
    price,
    compareAtPrice,
    isSale,
    publishedAt
  }
`;

export const BESTSELLER_PRODUCTS_QUERY = groq`
  *[_type == "product" && isActive == true && isBestseller == true] | order(publishedAt desc) [0...8] {
    _id,
    title,
    slug,
    shortDescription,
    images[0] {
      asset->,
      alt
    },
    price,
    compareAtPrice,
    isSale,
    publishedAt
  }
`;

export const NEW_ARRIVAL_PRODUCTS_QUERY = groq`
  *[_type == "product" && isActive == true && isNewArrival == true] | order(publishedAt desc) [0...8] {
    _id,
    title,
    slug,
    shortDescription,
    images[0] {
      asset->,
      alt
    },
    price,
    compareAtPrice,
    isSale,
    publishedAt
  }
`;

export const SALE_PRODUCTS_QUERY = groq`
  *[_type == "product" && isActive == true && isSale == true] | order(publishedAt desc) {
    _id,
    title,
    slug,
    shortDescription,
    images[0] {
      asset->,
      alt
    },
    price,
    compareAtPrice,
    isSale,
    publishedAt
  }
`;

// Category queries
export const CATEGORIES_QUERY = groq`
  *[_type == "category" && isActive == true && !defined(parent)] | order(sortOrder asc) {
    _id,
    name,
    slug,
    description,
    image {
      asset->,
      alt
    },
    sortOrder,
    "children": *[_type == "category" && parent._ref == ^._id && isActive == true] | order(sortOrder asc) {
      _id,
      name,
      slug,
      description,
      image {
        asset->,
        alt
      },
      sortOrder
    }
  }
`;

export const CATEGORY_QUERY = groq`
  *[_type == "category" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    description,
    image {
      asset->,
      alt
    },
    parent-> {
      _id,
      name,
      slug
    },
    "children": *[_type == "category" && parent._ref == ^._id && isActive == true] | order(sortOrder asc) {
      _id,
      name,
      slug,
      description,
      image {
        asset->,
        alt
      }
    },
    featuredProducts[]-> {
      _id,
      title,
      slug,
      shortDescription,
      images[0] {
        asset->,
        alt
      },
      price,
      compareAtPrice,
      isSale
    },
    seoTitle,
    seoDescription
  }
`;

// Brand queries
export const BRANDS_QUERY = groq`
  *[_type == "brand" && isActive == true] | order(sortOrder asc) {
    _id,
    name,
    slug,
    description,
    logo {
      asset->,
      alt
    },
    coverImage {
      asset->,
      alt
    },
    isFeatured,
    sortOrder
  }
`;

export const BRAND_QUERY = groq`
  *[_type == "brand" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    description,
    logo {
      asset->,
      alt
    },
    coverImage {
      asset->,
      alt
    },
    website,
    socialMedia,
    seoTitle,
    seoDescription
  }
`;

// Collection queries
export const COLLECTIONS_QUERY = groq`
  *[_type == "collection" && isActive == true] | order(sortOrder asc) {
    _id,
    title,
    slug,
    shortDescription,
    image {
      asset->,
      alt
    },
    isFeatured,
    publishedAt
  }
`;

export const COLLECTION_QUERY = groq`
  *[_type == "collection" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    shortDescription,
    image {
      asset->,
      alt
    },
    products[]-> {
      _id,
      title,
      slug,
      shortDescription,
      images[0] {
        asset->,
        alt
      },
      price,
      compareAtPrice,
      isSale,
      isActive
    },
    automaticProducts,
    seoTitle,
    seoDescription,
    publishedAt
  }
`;

// Homepage query
export const HOMEPAGE_QUERY = groq`
  *[_type == "homepage"][0] {
    title,
    heroSection {
      title,
      subtitle,
      backgroundImage {
        asset->,
        alt
      },
      ctaButton {
        text,
        link
      }
    },
    featuredProducts {
      title,
      subtitle,
      products[]-> {
        _id,
        title,
        slug,
        shortDescription,
        images[0] {
          asset->,
          alt
        },
        price,
        compareAtPrice,
        isSale
      }
    },
    featuredCategories {
      title,
      subtitle,
      categories[]-> {
        _id,
        name,
        slug,
        description,
        image {
          asset->,
          alt
        }
      }
    },
    promotionalBanners[] {
      title,
      subtitle,
      image {
        asset->,
        alt
      },
      link,
      buttonText,
      backgroundColor
    },
    testimonials {
      title,
      testimonials[] {
        name,
        review,
        rating,
        image {
          asset->
        },
        location
      }
    },
    newsletter {
      title,
      subtitle,
      placeholder,
      buttonText,
      backgroundImage {
        asset->
      }
    },
    seoTitle,
    seoDescription
  }
`;

// Blog queries
export const BLOG_POSTS_QUERY = groq`
  *[_type == "blogPost" && isPublished == true] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    featuredImage {
      asset->,
      alt
    },
    author {
      name,
      image {
        asset->
      }
    },
    categories,
    tags,
    isFeatured,
    readingTime,
    publishedAt
  }
`;

export const BLOG_POST_QUERY = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    content[] {
      ...,
      _type == "image" => {
        ...,
        asset->
      }
    },
    featuredImage {
      asset->,
      alt
    },
    author {
      name,
      bio,
      image {
        asset->
      }
    },
    categories,
    tags,
    relatedProducts[]-> {
      _id,
      title,
      slug,
      shortDescription,
      images[0] {
        asset->,
        alt
      },
      price,
      compareAtPrice,
      isSale
    },
    readingTime,
    seoTitle,
    seoDescription,
    publishedAt
  }
`;

export const FEATURED_BLOG_POSTS_QUERY = groq`
  *[_type == "blogPost" && isPublished == true && isFeatured == true] | order(publishedAt desc) [0...3] {
    _id,
    title,
    slug,
    excerpt,
    featuredImage {
      asset->,
      alt
    },
    author {
      name,
      image {
        asset->
      }
    },
    categories,
    readingTime,
    publishedAt
  }
`;

// Search query
export const SEARCH_QUERY = groq`
  *[_type == "product" && isActive == true && (
    title match $searchTerm + "*" ||
    shortDescription match $searchTerm + "*" ||
    tags[] match $searchTerm + "*" ||
    brand->name match $searchTerm + "*" ||
    categories[]->name match $searchTerm + "*"
  )] | order(publishedAt desc) {
    _id,
    title,
    slug,
    shortDescription,
    images[0] {
      asset->,
      alt
    },
    price,
    compareAtPrice,
    isSale,
    brand-> {
      name,
      slug
    },
    categories[]-> {
      name,
      slug
    }
  }
`;

// Products by category
export const PRODUCTS_BY_CATEGORY_QUERY = groq`
  *[_type == "product" && isActive == true && $categoryId in categories[]._ref] | order(publishedAt desc) {
    _id,
    title,
    slug,
    shortDescription,
    images[0] {
      asset->,
      alt
    },
    price,
    compareAtPrice,
    isSale,
    brand-> {
      name,
      slug
    }
  }
`;

// Products by brand
export const PRODUCTS_BY_BRAND_QUERY = groq`
  *[_type == "product" && isActive == true && brand._ref == $brandId] | order(publishedAt desc) {
    _id,
    title,
    slug,
    shortDescription,
    images[0] {
      asset->,
      alt
    },
    price,
    compareAtPrice,
    isSale,
    categories[]-> {
      name,
      slug
    }
  }
`;
