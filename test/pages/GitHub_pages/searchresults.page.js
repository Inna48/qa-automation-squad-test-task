class SearchResultsPage {
  get searchResults() {
    return $$(".Box-sc-62in7e-0.Kygaz");
  }
  get linkResults() {return $$(".Box-sc-62in7e-0.lnrylK search-title")}

  async checkResultsOfSearch(value) {
    await browser.waitUntil(async () => (await this.searchResults).length > 0, {
      timeout: 5000,
      timeoutMsg: "Search results did not appear",
    });

    const results = await this.searchResults;
    for (const result of results) {
      const text = await result.getText();
      expect(text.toLowerCase()).toContain(value);
     
    }

    const linksInResults = await this.linkResults;
    for(const link of linksInResults){
        const url = await link.getAttribute('href'); 
    expect(url.toLowerCase()).toContain(value.toLowerCase());
    }
  }
}
export default new SearchResultsPage();
