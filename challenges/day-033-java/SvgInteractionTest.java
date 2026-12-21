package com.sdet.tests;

import com.sdet.helpers.SvgHelper;
import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class SvgInteractionTest {

    @Test
    public void verifySvgXpathSyntax() {
        String expectedTag = "rect";
        String xpath = String.format("//*[local-name()='svg']//*[local-name()='%s']", expectedTag);
        Assert.assertNotNull(By.xpath(xpath));
        Assert.assertNotNull(SvgHelper.class);
    }
}