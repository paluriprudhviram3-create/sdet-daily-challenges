package com.sdet.auditing;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.logging.LogEntries;
import org.openqa.selenium.logging.LogEntry;
import org.openqa.selenium.logging.LogType;
import java.util.List;
import java.util.logging.Level;
import java.util.stream.Collectors;

public class ConsoleErrorAuditor {

    public static List<String> getSevereConsoleErrors(WebDriver driver) {
        LogEntries entries = driver.manage().logs().get(LogType.BROWSER);
        return entries.getAll().stream()
                .filter(entry -> entry.getLevel().intValue() >= Level.SEVERE.intValue())
                .map(LogEntry::getMessage)
                .collect(Collectors.toList());
    }
}