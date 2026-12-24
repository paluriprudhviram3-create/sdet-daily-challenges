package com.sdet.bdd.steps;

import com.sdet.driver.DriverManager;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import org.openqa.selenium.By;
import org.testng.Assert;

public class LoginSteps {

    @Given("the user navigates to the login portal")
    public void navigateToLogin() {
        DriverManager.getDriver().get("https://the-internet.herokuapp.com/login");
    }

    @Then("the login heading should be displayed")
    public void verifyLoginHeading() {
        String heading = DriverManager.getDriver().findElement(By.tagName("h2")).getText();
        Assert.assertEquals(heading, "Login Page");
    }
}