#!/bin/bash
git submodule update --init --recursive

cd minecraft-data
git sparse-checkout init --no-cone
git sparse-checkout set /data/pc/1.8/items.json

cd ..
git submodule update --force --checkout
