import { useLocation } from "react-router-dom";
import servicePages from "@/config/service-pages.json";
import blogPosts from "@/config/blog-posts.json";
import { postPath } from "@/config/i18n";
import ServiceDetailPage from "./ServiceDetailPage";
import BlogPostPage from "./BlogPostPage";
import NotFound from "./NotFound";

/** Service pages, blog posts, else 404. Lazy-loaded so their full copy stays out of the first JS chunk. */
const ContentRoute = () => {
  const path = useLocation().pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const page = servicePages.find((p) => p.path === path);
  if (page) return <ServiceDetailPage key={path} page={page} />;
  const post = blogPosts.find((p) => postPath(p) === path);
  if (post) return <BlogPostPage key={path} post={post} />;
  return <NotFound />;
};

export default ContentRoute;
