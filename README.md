# Currency Converter

[Release history](https://github.com/InukaWijerathna/Currency-Converter-App/releases) · Android 8.0 or newer

Release v1.3.1 lists `CurrencyConverter-v1.3.1.apk` and `SHA256SUMS.txt`.

Tap any amount to use that currency as the calculator input. The default order is GBP, USD, MYR and LKR. Open **Settings → Add currency** to add more, or tap a currency code to change or remove it.

The app uses Android WebView and includes an offline snapshot of daily rates from [ExchangeRate-API](https://www.exchangerate-api.com/). Check the displayed date before using a conversion. Flags come from [flag-icons](https://github.com/lipis/flag-icons) under the [MIT license](flags/LICENSE).

## Development

Run `python3 build.py` from the repository root and open the generated `Converter.html` for a standalone browser preview.

For Android, install Python 3, JDK 17, Android SDK 35 and Gradle 8.9. Set ANDROID_HOME to the SDK directory and run `gradle assembleDebug`. The APK appears under `build/outputs/apk/debug/`. Use a separate device or emulator for debug builds because they use a different signing key from the release.

Release signing credentials are kept outside the repository.

Created by [@InukaWijerathna](https://github.com/InukaWijerathna).

## Copyright and source availability

Copyright © 2027 Inuka Wijerathna. All rights reserved to the original work.

Source code is provided for reference. No open-source license is granted. Third-party components remain subject to their respective licenses.
