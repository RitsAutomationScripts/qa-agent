# Manual Test Cases — US-001 OrangeHRM User Login

**Application:** OrangeHRM Demo  
**URL:** https://opensource-demo.orangehrmlive.com/  
**Preconditions for login-page cases:** The application is accessible, the user has an active account, and the user is logged out.

Use the current credentials displayed on the OrangeHRM demo login page if they change. For cases requiring an empty field, leave it blank; `Blank` in the story's test data is not literal input.

## TC-001 — Verify login page controls

**Covers:** FR-001, FR-002, FR-003, FR-004

**Steps**
1. Open the OrangeHRM application URL.
2. Inspect the login page.

**Expected results**
- Username and Password fields are displayed.
- Login button and “Forgot your password?” link are displayed.

## TC-002 — Log in with valid credentials

**Covers:** FR-006, FR-008, AC-001

**Test data:** Username `Admin`; password `admin123`

**Steps**
1. Enter the valid username and password.
2. Click **Login**.

**Expected results**
- The user is authenticated and redirected to the dashboard.
- The Dashboard heading is displayed.

## TC-003 — Reject an invalid username

**Covers:** FR-007, AC-002

**Test data:** Username `InvalidUser`; password `admin123`

**Steps**
1. Enter the invalid username and valid password.
2. Click **Login**.

**Expected results**
- “Invalid credentials” is displayed.
- The user remains on the login page.

## TC-004 — Reject an invalid password

**Covers:** FR-007, AC-003

**Test data:** Username `Admin`; password `WrongPassword`

**Steps**
1. Enter the valid username and invalid password.
2. Click **Login**.

**Expected results**
- “Invalid credentials” is displayed.
- The user remains on the login page.

## TC-005 — Reject invalid username and password

**Covers:** FR-007; business rule: authentication failures must not reveal which credential is incorrect

**Test data:** Username `InvalidUser`; password `WrongPassword`

**Steps**
1. Enter the invalid username and invalid password.
2. Click **Login**.

**Expected results**
- “Invalid credentials” is displayed.
- The error does not indicate which credential is incorrect.
- The user remains on the login page.

## TC-006 — Require a username

**Covers:** FR-005, AC-004

**Test data:** Username blank; password `admin123`

**Steps**
1. Leave the username field blank.
2. Enter the valid password.
3. Click **Login**.

**Expected results**
- “Required” is displayed below the username field.

## TC-007 — Require a password

**Covers:** FR-005, AC-005

**Test data:** Username `Admin`; password blank

**Steps**
1. Enter the valid username.
2. Leave the password field blank.
3. Click **Login**.

**Expected results**
- “Required” is displayed below the password field.

## TC-008 — Require both credentials

**Covers:** FR-005, AC-006

**Test data:** Username blank; password blank

**Steps**
1. Leave both fields blank.
2. Click **Login**.

**Expected results**
- “Required” is displayed below both fields.
- The user remains on the login page.

## TC-009 — Mask password entry

**Covers:** FR-009, AC-007; business rule: passwords must not be displayed in plain text

**Steps**
1. Enter characters in the Password field.
2. Observe how the entered value is displayed.

**Expected results**
- The entered password characters are masked and are not displayed in plain text.

## TC-010 — Navigate to Reset Password

**Covers:** FR-004, AC-008

**Steps**
1. On the login page, click **Forgot your password?**.

**Expected results**
- The application navigates to the Reset Password page.

## TC-011 — Submit login with Enter

**Covers:** AC-009

**Test data:** Username `Admin`; password `admin123`

**Steps**
1. Enter the valid username and password.
2. Press **Enter** from the Password field.

**Expected results**
- The user is successfully authenticated and redirected to the dashboard.

## TC-012 — Redirect unauthenticated dashboard access

**Covers:** AC-010; business rule: only authenticated users can access the dashboard

**Precondition:** The user is not authenticated.

**Steps**
1. Attempt to access the dashboard URL directly.

**Expected results**
- The application redirects the user to the login page.
- Protected dashboard information is not accessible.

## TC-013 — Verify password case sensitivity

**Covers:** Business rule: passwords must be case-sensitive

**Test data:** Username `Admin`; password `ADMIN123` (case-altered version of the supplied `admin123`)

**Steps**
1. Enter the username and case-altered password.
2. Click **Login**.

**Expected results**
- The case-altered password is not accepted.
- “Invalid credentials” is displayed, and the user remains on the login page.
