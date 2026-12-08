#!/bin/bash
# Builds and signs english-league.apk with the Android SDK tools only (no Gradle).
# Usage: bash build.sh <versionCode> <versionName>
set -e
cd "$(dirname "$0")"
VC=${1:-1}; VN=${2:-1.0}
SDK="$LOCALAPPDATA/Android/Sdk"; BT="$SDK/build-tools/35.0.0"; JAR="$SDK/platforms/android-35/android.jar"
export JAVA_HOME="/c/Program Files/Android/Android Studio/jbr"; export PATH="$JAVA_HOME/bin:$PATH"
rm -rf build; mkdir -p build/gen build/classes build/dex
"$BT/aapt2.exe" compile --dir res -o build/res.zip
"$BT/aapt2.exe" link -I "$JAR" --manifest AndroidManifest.xml --java build/gen -o build/base.apk build/res.zip \
  --min-sdk-version 24 --target-sdk-version 35 --version-code "$VC" --version-name "$VN"
javac -nowarn --release 11 -classpath "$JAR" -d build/classes $(find src build/gen -name '*.java')
cmd //c "$(cygpath -w "$BT/d8.bat")" --release --lib "$(cygpath -w "$JAR")" --min-api 24 --output "$(cygpath -w build/dex)" $(find build/classes -name '*.class' | xargs -n1 cygpath -w)
cp build/base.apk build/unsigned.apk
(cd build/dex && python -c "import zipfile;z=zipfile.ZipFile('../unsigned.apk','a',zipfile.ZIP_DEFLATED);z.write('classes.dex');z.close()")
"$BT/zipalign.exe" -f -p 4 build/unsigned.apk build/aligned.apk
KS="${KEYSTORE_DIR:-/c/WalkRun/english-league-android/keystore}"; PW=$(cat "$KS/password.txt")
cmd //c "$(cygpath -w "$BT/apksigner.bat")" sign --ks "$(cygpath -w $KS/english-league.jks)" --ks-pass "pass:$PW" --key-pass "pass:$PW" --out "$(cygpath -w build/english-league.apk)" "$(cygpath -w build/aligned.apk)"
cmd //c "$(cygpath -w "$BT/apksigner.bat")" verify --print-certs "$(cygpath -w build/english-league.apk)" | head -3
ls -la build/english-league.apk
