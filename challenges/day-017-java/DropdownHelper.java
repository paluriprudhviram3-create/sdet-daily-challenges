package com.sdet.helpers;

import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.Select;
import java.util.List;
import java.util.stream.Collectors;

public class DropdownHelper {

    public static void selectByVisibleText(WebElement element, String text) {
        new Select(element).selectByVisibleText(text);
    }

    public static void selectByValue(WebElement element, String value) {
        new Select(element).selectByValue(value);
    }

    public static String getSelectedOptionText(WebElement element) {
        return new Select(element).getFirstSelectedOption().getText().trim();
    }

    public static List<String> getAllDropdownOptions(WebElement element) {
        return new Select(element).getOptions()
                .stream()
                .map(opt -> opt.getText().trim())
                .collect(Collectors.toList());
    }
}