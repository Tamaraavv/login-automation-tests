using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using NUnit.Framework;

namespace Login_automation2.Base   // ⚠️ MUST MATCH PROJECT NAME
{
    public class BaseTest   // ✅ MUST BE PUBLIC
    {
        protected IWebDriver driver;

        [SetUp]
        public void Setup()
        {
            driver = new ChromeDriver();
            driver.Navigate().GoToUrl("file:///C:/Users/38976/source/repos/Login%20automation2/Login%20automation2/PROJECT%20maison-store.html"); // your app URL
        }

        [TearDown]
        public void TearDown()
        {
            if (driver != null)
            {
                driver.Quit();
                driver.Dispose();
                driver = null;
            }
        }
    }
}