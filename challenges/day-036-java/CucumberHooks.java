package com.sdet.bdd.hooks;

import com.sdet.driver.DriverManager;
import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;

public class CucumberHooks {

    @Before
    public void beforeScenario() {
        DriverManager.setDriver(System.getProperty("browser", "chrome"));
    }

    @After
    public void afterScenario(Scenario scenario) {
        if (scenario.isFailed() && DriverManager.getDriver() != null) {
            byte[] screenshot = ((TakesScreenshot) DriverManager.getDriver()).getScreenshotAs(OutputType.BYTES);
            scenario.attach(screenshot, "image/png", scenario.getName() + "_failure");
        }
        DriverManager.quitDriver();
    }
}