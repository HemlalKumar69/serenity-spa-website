import { Helmet } from "react-helmet-async";

const SEO = ({
  title,
  description,
  canonical = "",
  image = "/logo.jpg",
}) => {
  const siteName = "Simran Day/Night Spa";

  const siteUrl = "https://serenityspa.onrender.com";

  const canonicalUrl = canonical
    ? `${siteUrl}${canonical}`
    : siteUrl;

  return (
    <Helmet>
      {/* ==================== BASIC SEO ==================== */}

      <title>{title}</title>

      <meta
        name="description"
        content={description}
      />

      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />

      <link
        rel="canonical"
        href={canonicalUrl}
      />

      {/* ==================== LANGUAGE ==================== */}

      <meta
        httpEquiv="content-language"
        content="en-IN"
      />

      {/* ==================== OPEN GRAPH ==================== */}

      <meta
        property="og:title"
        content={title}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:url"
        content={canonicalUrl}
      />

      <meta
        property="og:site_name"
        content={siteName}
      />

      <meta
        property="og:locale"
        content="en_IN"
      />

      <meta
        property="og:image"
        content={`${siteUrl}${image}`}
      />

      {/* ==================== TWITTER ==================== */}

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={title}
      />

      <meta
        name="twitter:description"
        content={description}
      />

      <meta
        name="twitter:image"
        content={`${siteUrl}${image}`}
      />
    </Helmet>
  );
};

export default SEO;