import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import pageService from "../api/Service/PageService";
import { aboutPageContent } from "@/data/aboutPageContent";

const About = () => {
  const [data, setData] = useState(aboutPageContent);

  const fetchAbout = async () => {
    try {
      const res = await pageService.getPageByName("about");

      if (res && res.content) {
        const merged = {
          ...aboutPageContent,
          ...res.content,
          values: aboutPageContent.values.map((item, index) => ({
            ...item,
            desc: res.content.values?.[index]?.desc || "",
          })),
        };

        setData(merged);
      }
    } catch (err) {
      console.log("Error loading about page", err);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  return (
    <Layout>
      <section className="py-16">
        <div className="section-container">

          {/* Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h1 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              About <span className="text-primary">RideSprint</span>
            </h1>

            <p className="text-muted-foreground leading-relaxed text-lg">
              {data.intro}
            </p>
          </motion.div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {data.values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 flex gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>

                <div>
                  <h3 className="font-heading font-semibold text-lg mb-2">
                    {v.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 text-center"
          >
            <h2 className="text-2xl font-heading font-bold mb-4">
              Our Story
            </h2>

            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {data.story}
            </p>
          </motion.div>

        </div>
      </section>
    </Layout>
  );
};

export default About;