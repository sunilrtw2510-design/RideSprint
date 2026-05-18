import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import pageService from "../api/Service/PageService";
import { faqsPageContent } from "@/data/legalPageContent";

const FAQs = () => {
  const [data, setData] = useState(faqsPageContent);

  const fetchFaqs = async () => {
    try {
      const res = await pageService.getPageByName("faqs");

      if (res?.content) {
        setData(res.content);
      }
    } catch (err) {
      console.log("Error loading faqs", err);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  return (
    <Layout>
      <section className="py-20 bg-muted/30 min-h-screen">
        <div className="section-container max-w-3xl">

          {/* SAME DESIGN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-heading font-bold mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h1>

            <p className="text-muted-foreground text-lg">
              {data.intro}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card p-6 md:p-8 rounded-2xl shadow-sm border border-border"
          >
            <Accordion type="single" collapsible className="w-full">

              {data.items?.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  
                  <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>

                  <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>

                </AccordionItem>
              ))}

            </Accordion>
          </motion.div>

        </div>
      </section>
    </Layout>
  );
};

export default FAQs;
