# OrangeHRM User Login: Authentication Requirements and Acceptance Criteria

**Source path:** `.github/agents/artifacts/orangehrm-user-login-authentication-requirements-and-acceptance-criteria-20261226-170227/story.json`

## POS-001 - Successful login with valid credentials

- **Category:** Positive
- **Preconditions:** The login page is open and valid username/password credentials are available.
- **Steps:**
  1. Enter the valid username.
  2. Enter the valid password.
  3. Click **Login**.
- **Expected results:** The user is redirected to the dashboard, and **Dashboard** is displayed.
- **Relevant acceptance criteria IDs:** AC-001

## NEG-001 - Login rejected for an invalid username

- **Category:** Negative
- **Preconditions:** The login page is open.
- **Steps:**
  1. Enter an invalid username.
  2. Enter a password.
  3. Click **Login**.
- **Expected results:** **Invalid credentials** is displayed and the login page remains displayed.
- **Relevant acceptance criteria IDs:** AC-002

## NEG-002 - Login rejected for an invalid password

- **Category:** Negative
- **Preconditions:** The login page is open.
- **Steps:**
  1. Enter a valid username.
  2. Enter an invalid password.
  3. Click **Login**.
- **Expected results:** **Invalid credentials** is displayed and the login page remains displayed.
- **Relevant acceptance criteria IDs:** AC-003

## BND-001 - Empty username at the username field boundary

- **Category:** Boundary
- **Preconditions:** The login page is open.
- **Steps:**
  1. Leave the username field empty.
  2. Enter a password.
  3. Submit the login attempt.
- **Expected results:** **Required** is displayed below the username field.
- **Relevant acceptance criteria IDs:** AC-004

## BND-002 - Empty password at the password field boundary

- **Category:** Boundary
- **Preconditions:** The login page is open.
- **Steps:**
  1. Enter a username.
  2. Leave the password field empty.
  3. Submit the login attempt.
- **Expected results:** **Required** is displayed below the password field.
- **Relevant acceptance criteria IDs:** AC-005

## BND-003 - Both credential fields left empty

- **Category:** Boundary
- **Preconditions:** The login page is open.
- **Steps:**
  1. Leave the username field empty.
  2. Leave the password field empty.
  3. Submit the login attempt.
- **Expected results:** **Required** is displayed below both fields and the login page remains displayed.
- **Relevant acceptance criteria IDs:** AC-006

## POS-002 - Password characters are masked

- **Category:** Positive
- **Preconditions:** The login page is open.
- **Steps:**
  1. Enter characters in the password field.
- **Expected results:** The entered password characters are masked.
- **Relevant acceptance criteria IDs:** AC-007

## POS-003 - Forgot password navigation

- **Category:** Positive
- **Preconditions:** The login page is open.
- **Steps:**
  1. Click **Forgot your password?**.
- **Expected results:** The user is redirected to the **Reset Password** page.
- **Relevant acceptance criteria IDs:** AC-008

## POS-004 - Valid login using Enter key

- **Category:** Positive
- **Preconditions:** The login page is open and valid username/password credentials are available.
- **Steps:**
  1. Enter the valid username.
  2. Enter the valid password in the password field.
  3. Press **Enter** in the password field.
- **Expected results:** The valid user is authenticated and redirected.
- **Relevant acceptance criteria IDs:** AC-009

## NEG-003 - Unauthenticated dashboard access is blocked

- **Category:** Negative
- **Preconditions:** The user is not authenticated.
- **Steps:**
  1. Attempt to access the dashboard.
- **Expected results:** Access is redirected to the login page, and protected dashboard information is not accessible.
- **Relevant acceptance criteria IDs:** AC-010
