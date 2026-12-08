package com.sdet.listeners;

import org.testng.IRetryAnalyzer;
import org.testng.ITestResult;

public class RetryAnalyzer implements IRetryAnalyzer {
    private int attemptCount = 0;
    private static final int MAX_RETRIES = 2;

    @Override
    public boolean retry(ITestResult result) {
        if (!result.isSuccess() && attemptCount < MAX_RETRIES) {
            attemptCount++;
            System.out.println("[RetryAnalyzer] Retrying test: " + result.getName() + " | Attempt: " + attemptCount);
            return true;
        }
        return false;
    }
}