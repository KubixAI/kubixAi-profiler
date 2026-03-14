export function SEOSchema() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://profiler.kubixai.co/#webapp",
        "name": "Kubix Profiler",
        "alternateName": "Kubix AI Kubix Profiler",
        "description": "Free open-source web-based GPU profiler for CUDA engineers. Upload .nvprof/.nsys files and get instant insights with interactive timeline, flame graphs, heatmaps, and AI-powered bottleneck analysis.",
        "url": "https://profiler.kubixai.co",
        "image": "https://profiler.kubixai.co/demo.png",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Web Browser",
        "permissions": "No permissions required",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "creator": {
          "@type": "Organization",
          "name": "Kubix AI",
          "url": "https://www.kubixai.co/"
        },
        "keywords": "GPU profiler, CUDA profiling, NVIDIA profiler, GPU performance, nvprof viewer, nsys viewer",
        "browserRequirements": "Requires modern web browser with JavaScript enabled"
      },
      {
        "@type": "Organization",
        "@id": "https://www.kubixai.co/#organization",
        "name": "Kubix AI",
        "url": "https://www.kubixai.co/",
        "logo": "https://www.kubixai.co/logo.png",
        "description": "AI-powered development tools for CUDA engineers and GPU developers",
        "foundingDate": "2024",
        "sameAs": [
          "https://twitter.com/kubixai_co",
          "https://github.com/Kubix-AI"
        ]
      },
      {
        "@type": "WebPage",
        "@id": "https://profiler.kubixai.co/#webpage",
        "url": "https://profiler.kubixai.co",
        "name": "Kubix Profiler - Interactive CUDA Performance Visualization",
        "description": "Free open-source web-based GPU profiler for CUDA engineers. Upload .nvprof/.nsys files and get instant insights with interactive visualizations.",
        "isPartOf": {
          "@id": "https://profiler.kubixai.co/#website"
        },
        "about": {
          "@id": "https://profiler.kubixai.co/#webapp"
        },
        "datePublished": "2024-01-01",
        "dateModified": new Date().toISOString().split('T')[0],
        "inLanguage": "en-US",
        "potentialAction": {
          "@type": "UseAction",
          "name": "Use Kubix Profiler",
          "target": "https://profiler.kubixai.co"
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}