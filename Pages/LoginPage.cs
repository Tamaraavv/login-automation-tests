using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;

namespace Login_automation2.Pages
{
    public class LoginPage
    {
        private IWebDriver driver;

        public LoginPage(IWebDriver driver)
        {
            this.driver = driver;
        }

        public IWebElement WaitForError()
        {
            WebDriverWait wait = new WebDriverWait(driver, TimeSpan.FromSeconds(5));

            return wait.Until(driver =>
            {
                var el = driver.FindElements(By.CssSelector("[data-testid='login-error']")).FirstOrDefault();
                return el != null && el.Displayed ? el : null;
            });
        }

        public IWebElement BrandName => driver.FindElement(By.XPath("//*[text()='Maison']"));

        public IWebElement Tagline => driver.FindElement(By.XPath("//*[text()='Curated Goods']"));


        public IWebElement Heading => driver.FindElement(By.XPath("//*[text()='Welcome back']"));

        public IWebElement SubTitle => driver.FindElement(By.XPath("//*[text()='Sign in to your account']"));

        public IWebElement UsernameInput => driver.FindElement(By.Name("username"));

        public IWebElement PasswordInput => driver.FindElement(By.Name("password"));

        public IWebElement SignInButton => driver.FindElement(By.XPath("//button[contains(text(),'Sign In')]"));

        public IWebElement CredentialsHint => driver.FindElement(By.ClassName("login-hint"));


        public void EnterUsername(string username)
        {
            UsernameInput.Clear();
            UsernameInput.SendKeys(username);
        }

        public void EnterPassword(string password)
        {
            PasswordInput.Clear();
            PasswordInput.SendKeys(password);
        }

        public void ClickSignIn()
        {
            SignInButton.Click();
        }

        public void Login(string username, string password)
        {
            EnterUsername(username);
            EnterPassword(password);
            ClickSignIn();
        }

        public bool IsLoginPageDisplayed()
        {
            return BrandName.Displayed && Heading.Displayed;
        }

        public bool IsUsernameFocused()
        {
            return UsernameInput.Equals(driver.SwitchTo().ActiveElement());
        }
        // TOGGLE BUTTON
        public IWebElement PasswordToggle =>
            driver.FindElement(By.XPath("//button[contains(text(),'Show') or contains(text(),'Hide')]"));

        // GET PASSWORD INPUT TYPE
        public string GetPasswordFieldType()
        {
            return PasswordInput.GetAttribute("type");
        }

        // CHECK IF PASSWORD IS MASKED
        public bool IsPasswordMasked()
        {
            return GetPasswordFieldType() == "password";
        }

        // CHECK IF PASSWORD IS VISIBLE
        public bool IsPasswordVisible()
        {
            return GetPasswordFieldType() == "text";
        }

        // CLICK TOGGLE
        public void ClickPasswordToggle()
        {
            PasswordToggle.Click();
        }

        // GET TOGGLE TEXT
        public string GetToggleText()
        {
            return PasswordToggle.Text;
        }

        // ERROR MESSAGE
        public IWebElement ErrorMessage =>
     driver.FindElement(By.CssSelector("[data-testid='login-error']"));

        public bool IsErrorDisplayed()
        {
            try
            {
                WebDriverWait wait = new WebDriverWait(driver, TimeSpan.FromSeconds(5));

                IWebElement error = wait.Until(d =>
                {
                    var elements = d.FindElements(By.CssSelector("[data-testid='login-error']"));
                    return elements.Count > 0 && elements[0].Displayed ? elements[0] : null;
                });

                return error != null;
            }
            catch
            {
                return false;
            }
        }

        public string GetErrorText()
        {
            return ErrorMessage.Text;
        }

        public string GetErrorType()
        {
            return ErrorMessage.GetAttribute("data-error-type");
        }
    }
}