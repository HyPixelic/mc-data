#!/bin/bash
git submodule update --init --recursive

cd minecraft-data
git sparse-checkout init --no-cone
git sparse-checkout set /data/pc/1.8/items.json # Future file paths will be appended here

cd ..
git submodule update --force --checkout
