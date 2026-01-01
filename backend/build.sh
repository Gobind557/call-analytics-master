#!/bin/bash
set -e

# Upgrade pip, setuptools, and wheel first
python -m pip install --upgrade pip setuptools wheel

# Install requirements
pip install -r requirements.txt

