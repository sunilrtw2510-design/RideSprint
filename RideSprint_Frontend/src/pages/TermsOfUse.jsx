import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import pageService from "../api/Service/PageService";
import { termsPageContent } from "@/data/legalPageContent";

const TermsOfUse = () => {
  const [data, setData] = useState(termsPageContent);

  const fetchTerms = async () => {
    try {
      const res = await pageService.getPageByName("terms");

      if (res?.content) {
        setData(res.content);
      }
    } catch (err) {
      console.log("Error loading terms", err);
    }
  };

  useEffect(() => {
    fetchTerms();
  }, []);

  return (
    <Layout>
      <section className="py-20 min-h-screen">
        <div className="section-container max-w-4xl mx-auto">

          {/* ✅ SAME AS BEFORE */}
          <h1 className="text-4xl font-heading font-bold mb-8 text-center">
            Terms of <span className="text-primary">Use</span>
          </h1>

          <div className="glass-card p-8 md:p-12 prose prose-stone max-w-none">

            {/* ✅ SAME STYLE */}
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              {data.intro}
            </p>

            {/* ✅ SAME LOOP */}
            {data.sections?.map((section, index) => (
              <div key={section.title}>
                <h2 className="text-2xl font-bold mt-8 mb-4">
                  {index + 1}. {section.title}
                </h2>

                <p className="text-muted-foreground mb-4">
                  {section.body}
                </p>
              </div>
            ))}

            {/* ✅ SAME BUTTON */}
            <div className="mt-12 flex justify-center">
              <Link to="/">
                <Button>Back to Home</Button>
              </Link>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TermsOfUse;
