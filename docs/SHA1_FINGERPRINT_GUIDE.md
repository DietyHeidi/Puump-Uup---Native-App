# SHA-1 Fingerprint Guide for Android Development

## Method 1: PowerShell (Alternative Command)

Try this command instead (without the Select-String filter):

```powershell
keytool -list -v -keystore "C:\Users\karma\.android\debug.keystore" -alias androiddebugkey -storepass android -keypass android
```

Look for a line that says:
```
Certificate fingerprints:
     SHA1: XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX
```

## Method 2: Using Gradle (Recommended)

In your project root directory, run:

```bash
# For Windows PowerShell/CMD
.\gradlew signingReport

# For macOS/Linux
./gradlew signingReport
```

This will show all signing configurations including SHA-1 fingerprints.

## Method 3: Android Studio

1. Open Android Studio
2. Open your project
3. Click on **Gradle** tab (usually on the right side)
4. Navigate to: `YourAppName > Tasks > android > signingReport`
5. Double-click on `signingReport`
6. Check the **Run** tab at the bottom for the output

## Method 4: Manual PowerShell Check

Run the keytool command without filtering and manually look for the SHA1 line:

```powershell
keytool -list -v -keystore "C:\Users\karma\.android\debug.keystore" -alias androiddebugkey -storepass android -keypass android > fingerprint_output.txt
```

Then open `fingerprint_output.txt` and search for "SHA1".

## Method 5: Google Play Console (If App is Published)

1. Go to [Google Play Console](https://play.google.com/console)
2. Select your app
3. Go to **Setup > App signing**
4. You'll see the SHA-1 certificate fingerprint there

## Troubleshooting

- Make sure Java is properly installed and in your PATH
- The debug keystore should be located at: `C:\Users\[username]\.android\debug.keystore`
- If the keystore doesn't exist, run your app once in debug mode to generate it

## What the SHA-1 Looks Like

The SHA-1 fingerprint is a 40-character hexadecimal string that looks like:
```
AA:BB:CC:DD:EE:FF:11:22:33:44:55:66:77:88:99:00:AA:BB:CC:DD
```

## Next Steps

Once you have the SHA-1 fingerprint:
1. Copy the entire fingerprint (including colons)
2. Add it to your Google Services configuration
3. Update your Firebase/Google Cloud project settings
