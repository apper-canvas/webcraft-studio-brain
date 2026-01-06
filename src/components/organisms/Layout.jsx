import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "@/components/organisms/Header";
import Footer from "@/components/organisms/Footer";
import socialLinkService from "@/services/api/socialLinkService";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";

const Layout = () => {
  const [socialLinks, setSocialLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSocialLinks = async () => {
    try {
      setError("");
      setLoading(true);
      const data = await socialLinkService.getAll();
      setSocialLinks(data);
    } catch (err) {
      setError(err.message || "Failed to load navigation");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSocialLinks();
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadSocialLinks} />;

  return (
    <div className="min-h-screen bg-background">
      <Header socialLinks={socialLinks} />
      <main className="pt-20">
        <Outlet />
      </main>
      <Footer socialLinks={socialLinks} />
    </div>
  );
};

export default Layout;