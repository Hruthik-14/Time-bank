import sys
import time

# Force UTF-8 output to avoid Windows cp1252 encoding crash
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


def run_test():
    options = webdriver.ChromeOptions()
    # options.add_argument('--headless')

    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)
    wait = WebDriverWait(driver, 10)

    try:
        print("=== Starting E2E Transfer Test ===")

        # --------------------------------------------------
        # 1. Register User A
        # --------------------------------------------------
        driver.get("http://localhost:5173/login")
        wait.until(EC.presence_of_element_located((By.XPATH, "//*[contains(text(),'Sign up')]"))).click()

        user_a = f"UserA_{int(time.time())}"
        wait.until(EC.presence_of_element_located((By.XPATH, "//input[@type='text']"))).send_keys(user_a)
        driver.find_element(By.XPATH, "//input[@type='password']").send_keys("testpass")
        driver.find_element(By.XPATH, "//*[contains(text(),'Create Account')]").click()

        # Wait until redirected to dashboard (navbar appears)
        wait.until(EC.presence_of_element_located((By.XPATH, "//*[contains(text(),'Dashboard')]")))
        print(f"[OK] Registered and logged in as User A: {user_a}")

        # --------------------------------------------------
        # 2. User A creates a service offer on Marketplace
        # --------------------------------------------------
        driver.get("http://localhost:5173/marketplace")
        # Click "New Post" button
        wait.until(EC.element_to_be_clickable((By.XPATH, "//*[contains(text(),'New Post')]"))).click()

        # Wait for the form to appear (number input renders)
        hours_input = wait.until(EC.presence_of_element_located((By.XPATH, "//input[@type='number']")))
        hours_input.clear()
        hours_input.send_keys("3")

        title_input = driver.find_element(By.XPATH, "//input[@type='text']")
        title_input.send_keys("Offering CSS Help")

        driver.find_element(By.XPATH, "//textarea").send_keys("I will fix your layout.")
        driver.find_element(By.XPATH, "//*[contains(text(),'Publish Post')]").click()

        # Wait for form to close (post appears in the list)
        time.sleep(2)
        print("[OK] User A created a service offer: 'Offering CSS Help' (3 hrs)")

        # --------------------------------------------------
        # 3. Logout User A
        # --------------------------------------------------
        driver.find_element(By.XPATH, "//*[contains(text(),'Logout')]").click()
        wait.until(EC.presence_of_element_located((By.XPATH, "//*[contains(text(),'Welcome Back') or contains(text(),'Sign In')]")))
        print("[OK] User A logged out.")

        # --------------------------------------------------
        # 4. Register User B
        # --------------------------------------------------
        driver.find_element(By.XPATH, "//*[contains(text(),'Sign up')]").click()
        user_b = f"UserB_{int(time.time())}"
        wait.until(EC.presence_of_element_located((By.XPATH, "//input[@type='text']"))).send_keys(user_b)
        driver.find_element(By.XPATH, "//input[@type='password']").send_keys("testpass")
        driver.find_element(By.XPATH, "//*[contains(text(),'Create Account')]").click()

        wait.until(EC.presence_of_element_located((By.XPATH, "//*[contains(text(),'Dashboard')]")))
        print(f"[OK] Registered and logged in as User B: {user_b}")

        # --------------------------------------------------
        # 5. User B sends 3 hours to User A via Marketplace
        # --------------------------------------------------
        driver.get("http://localhost:5173/marketplace")
        time.sleep(2)

        send_buttons = driver.find_elements(By.XPATH, "//*[contains(text(),'Send')]")
        if send_buttons:
            send_buttons[0].click()
            time.sleep(1)
            # Dismiss any alert popup
            try:
                alert = driver.switch_to.alert
                alert_text = alert.text
                print(f"[INFO] Alert: {alert_text}")
                alert.accept()
            except Exception:
                pass
            print("[OK] Transfer button clicked — 3 hours sent from User B to User A.")
        else:
            print("[WARN] No 'Send' button visible. Skipping transfer step.")

        time.sleep(2)

        # --------------------------------------------------
        # 6. Verify User B's balance is -3 on Dashboard
        # --------------------------------------------------
        driver.get("http://localhost:5173/")
        time.sleep(2)
        page_source = driver.page_source

        try:
            balance_el = driver.find_element(By.XPATH, "//*[contains(text(),'-3')]")
            balance_text = balance_el.text
        except Exception:
            balance_text = "(not directly visible in element)"

        print(f"[INFO] User B balance: {balance_text}")
        assert "-3" in page_source, "ASSERTION FAILED: -3 not found in page source. Transfer may not have applied."
        print("[PASS] Credit Ledger correctly shows User B at -3 hours!")

    except AssertionError as ae:
        print(f"[FAIL] Assertion error: {ae}")
    except Exception as e:
        import traceback
        print(f"[FAIL] Test failed: {e}")
        traceback.print_exc()
    finally:
        driver.quit()
        print("=== Test Complete ===")


if __name__ == "__main__":
    run_test()
