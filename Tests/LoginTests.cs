using NUnit.Framework;
using Login_automation2.Base;
using Login_automation2.Pages;

namespace Login_automation2.Tests
{
    public class LoginTests : BaseTest
    {
        private LoginPage loginPage;

        [SetUp]
        public void Init()
        {
            loginPage = new LoginPage(driver);
        }

        // =========================
        // SCENARIO 1
        // =========================
        [Test]
        public void LoginPage_Loads_On_Start()
        {
            Assert.That(loginPage.IsLoginPageDisplayed(), Is.True);

            Assert.That(loginPage.BrandName.Displayed, Is.True);
            Assert.That(loginPage.Tagline.Displayed, Is.True);
        }

        // =========================
        // SCENARIO 2
        // =========================
        [Test]


        public void LoginForm_Elements_Are_Visible()
        {
            Assert.That(loginPage.Heading.Displayed, Is.True);
            Assert.That(loginPage.SubTitle.Displayed, Is.True);

            Assert.That(loginPage.UsernameInput.Displayed, Is.True);
            Assert.That(loginPage.PasswordInput.Displayed, Is.True);

            Assert.That(loginPage.SignInButton.Displayed, Is.True);
            Assert.That(loginPage.CredentialsHint.Displayed, Is.True);
        }

        // =========================
        // SCENARIO 3
        // =========================
        [Test]
        public void Username_Is_AutoFocused()
        {
            Assert.That(loginPage.IsUsernameFocused(), Is.True);
        }

        [Test]
        public void Password_Is_Hidden_By_Default()
        {
            loginPage.EnterPassword("mypassword");

            Assert.That(loginPage.GetPasswordFieldType(), Is.EqualTo("password"));
            Assert.That(loginPage.IsPasswordMasked(), Is.True);

            Assert.That(loginPage.PasswordToggle.Displayed, Is.True);
            Assert.That(loginPage.GetToggleText(), Is.EqualTo("Show"));
        }

        [Test]
        public void Password_Can_Be_Revealed()
        {
            loginPage.EnterPassword("mypassword");

            Assert.That(loginPage.IsPasswordMasked(), Is.True);

            loginPage.ClickPasswordToggle();

            Assert.That(loginPage.GetPasswordFieldType(), Is.EqualTo("text"));
            Assert.That(loginPage.IsPasswordVisible(), Is.True);

            Assert.That(loginPage.GetToggleText(), Is.EqualTo("Hide"));
        }

        [Test]
        public void Password_Can_Be_Hidden_Again()
        {
            loginPage.EnterPassword("mypassword");

            loginPage.ClickPasswordToggle(); // Show
            Assert.That(loginPage.GetToggleText(), Is.EqualTo("Hide"));

            loginPage.ClickPasswordToggle(); // Hide again

            Assert.That(loginPage.GetPasswordFieldType(), Is.EqualTo("password"));
            Assert.That(loginPage.IsPasswordMasked(), Is.True);

            Assert.That(loginPage.GetToggleText(), Is.EqualTo("Show"));
        }

        [Test]
        public void Login_Fails_When_Both_Fields_Are_Empty()
        {
            loginPage.ClickSignIn();

            var error = loginPage.WaitForError();

            Assert.That(error.Text, Is.EqualTo("Please fill in both fields"));
            Assert.That(error.GetAttribute("data-error-type"), Is.EqualTo("empty-fields"));
        }


        [Test]
        public void Login_Fails_When_Username_Is_Empty()
        {
            loginPage.EnterPassword("somepassword");

            loginPage.ClickSignIn();

            var error = loginPage.WaitForError();

            Assert.That(error.Text, Is.EqualTo("Please fill in both fields"));
            Assert.That(error.GetAttribute("data-error-type"), Is.EqualTo("empty-fields"));
        }

        [Test]
        public void Login_Fails_When_Password_Is_Empty()
        {
            loginPage.EnterUsername("someuser");

            loginPage.ClickSignIn();

            Assert.That(loginPage.IsErrorDisplayed(), Is.True);
            Assert.That(loginPage.GetErrorText(), Is.EqualTo("Please fill in both fields"));

            Assert.That(loginPage.GetErrorType(), Is.EqualTo("empty-fields"));
        }

        [Test]
        public void Login_Fails_When_Fields_Contain_Only_Whitespace()
        {
            loginPage.EnterUsername("   ");
            loginPage.EnterPassword("   ");

            loginPage.ClickSignIn();

            Assert.That(loginPage.IsErrorDisplayed(), Is.True);
            Assert.That(loginPage.GetErrorText(), Is.EqualTo("Please fill in both fields"));

            Assert.That(loginPage.GetErrorType(), Is.EqualTo("empty-fields"));
        }
    }
}