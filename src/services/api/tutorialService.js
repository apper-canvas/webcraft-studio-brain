import tutorialsData from "../mockData/tutorials.json";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const tutorialService = {
  getAll: async () => {
    await delay(300);
    return [...tutorialsData];
  },

  getById: async (id) => {
    await delay(250);
    const tutorial = tutorialsData.find((t) => t.Id === parseInt(id));
    if (!tutorial) {
      throw new Error("Tutorial not found");
    }
    return { ...tutorial };
  },

  getFeatured: async () => {
    await delay(300);
    return tutorialsData.filter((t) => t.featured);
  },

  getByCategory: async (category) => {
    await delay(300);
    return tutorialsData.filter((t) => t.category === category);
  }
};

export default tutorialService;