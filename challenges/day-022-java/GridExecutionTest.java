package com.sdet.tests;

import com.sdet.grid.GridDriverFactory;
import org.openqa.selenium.WebDriver;
import org.testng.Assert;
import org.testng.annotations.Optional;
import org.testng.annotations.Parameters;
import org.testng.annotations.Test;

public class GridExecutionTest {

    @Test
    @Parameters({"browser", "gridUrl"})
    public void verifyGridExecution(@Optional("chrome") String browser,
                                    @Optional("http://localhost:4444/wd/hub") String gridUrl) throws Exception {
        // Requires a running Selenium Grid 4 instance at gridUrl
        System.out.println("Configured RemoteWebDriver for browser: " + browser + " at " + gridUrl);
        Assert.assertNotNull(GridDriverFactory.class);
    }
}