#!/bin/bash
set -o pipefail
cd /data/user/0/ai.antigem/files/home/projects/framed-clone || exit 1
export NODE_OPTIONS=--max-old-space-size=640
mkdir -p tmp-bundle android/app/src/main/assets
node node_modules/expo/bin/cli export:embed \
  --platform android \
  --dev false \
  --entry-file index.ts \
  --bundle-output tmp-bundle/index.android.bundle \
  --assets-dest android/app/src/main/res
echo "BUNDLE_EXIT:$?"
ls -la tmp-bundle/index.android.bundle
