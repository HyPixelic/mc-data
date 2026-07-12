#!/bin/bash
git submodule update --init --recursive

cd minecraft-data
git sparse-checkout init --cone
git sparse-checkout set ./data/pc

cd ..
git submodule update --force --checkout
