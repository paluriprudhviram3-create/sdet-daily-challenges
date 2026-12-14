package com.sdet.tests;

import com.sdet.config.ConfigReader;
import org.testng.Assert;
import org.testng.annotations.Test;

public class ConfigReaderTest {

    @Test
    public void verifySystemPropertyOverride() {
        System.setProperty("baseUrl", "https://staging.example.com");
        String url = ConfigReader.get("baseUrl", "https://qa.example.com");
        Assert.assertEquals(url, "https://staging.example.com");
        System.clearProperty("baseUrl");
    }
}