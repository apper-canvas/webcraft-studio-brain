import socialLinksData from "../mockData/socialLinks.json";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const socialLinkService = {
  getAll: async () => {
    await delay(200);
    return [...socialLinksData];
  },

  getById: async (id) => {
    await delay(200);
    const link = socialLinksData.find((l) => l.Id === parseInt(id));
    if (!link) {
      throw new Error("Social link not found");
    }
    return { ...link };
  }
};

export default socialLinkService;