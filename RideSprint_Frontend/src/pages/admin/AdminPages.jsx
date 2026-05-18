import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { aboutPageContent } from "@/data/aboutPageContent";
import { faqsPageContent, privacyPageContent, termsPageContent } from "@/data/legalPageContent";
import { Plus, Trash2 } from "lucide-react";
import pageService from "../../api/Service/PageService";

const clonePageContent = (content) => JSON.parse(JSON.stringify(content));

const createLegalSection = () => ({
  title: "New Section",
  body: "Write the new section content here.",
});

const createFaqItem = () => ({
  question: "New question",
  answer: "Write the answer here.",
});

const defaultAboutContent = {
  intro: "",
  story: "",
  values: [
    { title: "Our Mission", desc: "" },
    { title: "Our Vision", desc: "" },
    { title: "Community First", desc: "" },
    { title: "Quality Assured", desc: "" },
  ],
};

const normalizeContent = (data = {}, page = "") => {
  if (page === "about") {
    return {
      intro: data.intro || "",
      story: data.story || "",
      values:
        data.values && data.values.length > 0
          ? data.values
          : defaultAboutContent.values,
      sections: [],
      items: [],
    };
  }

  return {
    intro: data.intro || "",
    story: data.story || "",
    values: data.values || [],
    sections: data.sections || [],
    items: data.items || [],
  };
};
const AdminPages = () => {
  const [selectedPage, setSelectedPage] = useState("about");
  const [loading, setLoading] = useState(false);
  // const [pagesData, setPagesData] = useState({
  //   about: aboutPageContent,
  //   terms: termsPageContent,
  //   privacy: privacyPageContent,
  //   faqs: faqsPageContent,
  // });

const [currentContent, setCurrentContent] = useState(() =>
  normalizeContent({})
);

// useEffect(() => {
//   setCurrentContent(normalizeContent(pagesData[selectedPage]));
// }, [selectedPage, pagesData]);

const fetchPage = async () => {
  try {
    setLoading(true);

    const res = await pageService.getPageByName(selectedPage);

    if (res && res.content) {
      setCurrentContent(normalizeContent(res.content, selectedPage));
    } else {
      setCurrentContent(normalizeContent({}, selectedPage));
    }

  } catch (error) {
    console.log("Error fetching page:", error);
    setCurrentContent(normalizeContent({}, selectedPage));
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchPage();
}, [selectedPage]);
  
const handlePageChange = (value) => {
  setSelectedPage(value);
};
  const handleAboutChange = (field, value) => {
    setCurrentContent((prevContent) => ({
      ...prevContent,
      [field]: value,
    }));
  };

  const handleAboutValueChange = (index, value) => {
    setCurrentContent((prevContent) => ({
      ...prevContent,
      values: prevContent.values.map((item, currentIndex) => (
        currentIndex === index ? { ...item, desc: value } : item
      )),
    }));
  };

  const handleLegalSectionChange = (index, field, value) => {
    setCurrentContent((prevContent) => ({
      ...prevContent,
      sections: prevContent.sections.map((section, currentIndex) => (
        currentIndex === index ? { ...section, [field]: value } : section
      )),
    }));
  };

  const handleAddLegalSection = () => {
    setCurrentContent((prevContent) => ({
      ...prevContent,
      sections: [...prevContent.sections, createLegalSection()],
    }));
  };

  const handleDeleteLegalSection = (index) => {
    setCurrentContent((prevContent) => ({
      ...prevContent,
      sections: prevContent.sections.filter((_, currentIndex) => currentIndex !== index),
    }));
  };

  const handleFaqChange = (index, field, value) => {
    setCurrentContent((prevContent) => ({
      ...prevContent,
      items: prevContent.items.map((item, currentIndex) => (
        currentIndex === index ? { ...item, [field]: value } : item
      )),
    }));
  };

  const handleAddFaqItem = () => {
    setCurrentContent((prevContent) => ({
      ...prevContent,
      items: [...prevContent.items, createFaqItem()],
    }));
  };

  const handleDeleteFaqItem = (index) => {
    setCurrentContent((prevContent) => ({
      ...prevContent,
      items: prevContent.items.filter((_, currentIndex) => currentIndex !== index),
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    await pageService.createPage({
      pageName: selectedPage,
      content: currentContent
    });

    toast.success("Page saved to database!");

    await fetchPage(); // ✅ ab kaam karega

  } catch (error) {
    console.error(error);
    toast.error("Failed to save page");
  }

  setLoading(false);
};

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Pages</h1>
          <p className="text-muted-foreground mt-2">Update the content for static pages on your website</p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>Page Content Editor</CardTitle>
              <CardDescription>Select a page and update its content</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Select Page <span className="text-red-500">*</span></Label>
                <Select value={selectedPage} onValueChange={handlePageChange}>
                  <SelectTrigger className="w-full sm:w-[300px]">
                    <SelectValue placeholder="Select a page" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="about">About Us</SelectItem>
                    <SelectItem value="terms">Terms & Conditions</SelectItem>
                    <SelectItem value="privacy">Privacy Policy</SelectItem>
                    <SelectItem value="faqs">FAQs</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                {selectedPage === "about" && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="about-intro">About RideSprint <span className="text-red-500">*</span></Label>
                      <Textarea
                        id="about-intro"
                        required
                        value={currentContent.intro}
                        onChange={(e) => handleAboutChange("intro", e.target.value)}
                        placeholder="Write the About RideSprint introduction..."
                        className="min-h-[130px]"
                      />
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      {currentContent.values?.map((section, index) => (
                        <div key={index} className="space-y-2">
                          <Label htmlFor={`about-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                            {section.title} <span className="text-red-500">*</span>
                          </Label>
                          <Textarea
                            id={`about-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                            required
                            value={section.desc}
                            onChange={(e) => handleAboutValueChange(index, e.target.value)}
                            placeholder={`Write the ${section.title} content...`}
                            className="min-h-[130px]"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="about-story">Our Story <span className="text-red-500">*</span></Label>
                      <Textarea
                        id="about-story"
                        required
                        value={currentContent.story}
                        onChange={(e) => handleAboutChange("story", e.target.value)}
                        placeholder="Write the Our Story section..."
                        className="min-h-[160px]"
                      />
                    </div>
                  </div>
                )}

                {selectedPage === "terms" && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="terms-intro">Terms Introduction <span className="text-red-500">*</span></Label>
                      <Textarea
                        id="terms-intro"
                        required
                        value={currentContent.intro}
                        onChange={(e) => setCurrentContent((prevContent) => ({ ...prevContent, intro: e.target.value }))}
                        placeholder="Write the Terms introduction..."
                        className="min-h-[130px]"
                      />
                    </div>

                    {currentContent.sections?.map((section, index) => (
                      <div key={index} className="space-y-4 rounded-lg border p-4">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-semibold">Section {index + 1}</h3>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => handleDeleteLegalSection(index)}
                            disabled={currentContent.sections.length === 1}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid gap-4 md:grid-cols-[260px_1fr] md:items-start">
                          <div className="space-y-2">
                            <Label htmlFor={`terms-title-${index}`}>Section Title <span className="text-red-500">*</span></Label>
                            <Textarea
                              id={`terms-title-${index}`}
                              required
                              value={section.title}
                              onChange={(e) => handleLegalSectionChange(index, "title", e.target.value)}
                              className="min-h-[80px]"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor={`terms-body-${index}`}>Section Content <span className="text-red-500">*</span></Label>
                            <Textarea
                              id={`terms-body-${index}`}
                              required
                              value={section.body}
                              onChange={(e) => handleLegalSectionChange(index, "body", e.target.value)}
                              className="min-h-[120px]"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button type="button" variant="outline" onClick={handleAddLegalSection} className="w-full sm:w-auto">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Terms Section
                    </Button>
                  </div>
                )}

                {selectedPage === "privacy" && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="privacy-intro">Privacy Introduction <span className="text-red-500">*</span></Label>
                      <Textarea
                        id="privacy-intro"
                        required
                        value={currentContent.intro}
                        onChange={(e) => setCurrentContent((prevContent) => ({ ...prevContent, intro: e.target.value }))}
                        placeholder="Write the Privacy Policy introduction..."
                        className="min-h-[130px]"
                      />
                    </div>

                    {currentContent.sections.map((section, index) => (
                      <div key={index} className="space-y-4 rounded-lg border p-4">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-semibold">Section {index + 1}</h3>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => handleDeleteLegalSection(index)}
                            disabled={currentContent.sections.length === 1}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid gap-4 md:grid-cols-[260px_1fr] md:items-start">
                          <div className="space-y-2">
                            <Label htmlFor={`privacy-title-${index}`}>Section Title <span className="text-red-500">*</span></Label>
                            <Textarea
                              id={`privacy-title-${index}`}
                              required
                              value={section.title}
                              onChange={(e) => handleLegalSectionChange(index, "title", e.target.value)}
                              className="min-h-[80px]"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor={`privacy-body-${index}`}>Section Content <span className="text-red-500">*</span></Label>
                            <Textarea
                              id={`privacy-body-${index}`}
                              required
                              value={section.body}
                              onChange={(e) => handleLegalSectionChange(index, "body", e.target.value)}
                              className="min-h-[120px]"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button type="button" variant="outline" onClick={handleAddLegalSection} className="w-full sm:w-auto">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Privacy Section
                    </Button>
                  </div>
                )}

                {selectedPage === "faqs" && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="faqs-intro">FAQs Introduction <span className="text-red-500">*</span></Label>
                      <Textarea
                        id="faqs-intro"
                        required
                        value={currentContent.intro}
                        onChange={(e) => setCurrentContent((prevContent) => ({ ...prevContent, intro: e.target.value }))}
                        placeholder="Write the FAQ intro..."
                        className="min-h-[100px]"
                      />
                    </div>

                    {currentContent.items?.map((item, index) => (
                      <div key={index} className="space-y-4 rounded-lg border p-4">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-semibold">FAQ {index + 1}</h3>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => handleDeleteFaqItem(index)}
                            disabled={currentContent.items.length === 1}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`faq-question-${index}`}>Question <span className="text-red-500">*</span></Label>
                          <Textarea
                            id={`faq-question-${index}`}
                            required
                            value={item.question}
                            onChange={(e) => handleFaqChange(index, "question", e.target.value)}
                            className="min-h-[80px]"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`faq-answer-${index}`}>Answer <span className="text-red-500">*</span></Label>
                          <Textarea
                            id={`faq-answer-${index}`}
                            required
                            value={item.answer}
                            onChange={(e) => handleFaqChange(index, "answer", e.target.value)}
                            className="min-h-[110px]"
                          />
                        </div>
                      </div>
                    ))}
                    <Button type="button" variant="outline" onClick={handleAddFaqItem} className="w-full sm:w-auto">
                      <Plus className="mr-2 h-4 w-4" />
                      Add FAQ
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex justify-end border-t p-6">
              <Button type="submit" disabled={loading}>
                {loading ? "Updating..." : "Update Content"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AdminPages;
