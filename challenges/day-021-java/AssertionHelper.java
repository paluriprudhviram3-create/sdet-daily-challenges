package com.sdet.assertions;

import org.testng.asserts.SoftAssert;

public class AssertionHelper {
    private static final ThreadLocal<SoftAssert> softAssertThread = ThreadLocal.withInitial(SoftAssert::new);

    public static SoftAssert getSoftAssert() {
        return softAssertThread.get();
    }

    public static void assertAllAndReset() {
        try {
            softAssertThread.get().assertAll();
        } finally {
            softAssertThread.remove();
        }
    }
}