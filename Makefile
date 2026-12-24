SHELL := /bin/bash
.SHELLFLAGS := -eo pipefail -c
.ONESHELL:
.DEFAULT_GOAL := help

IDF_ACTIVATE ?= $(HOME)/.espressif/tools/activate_idf_v6.1.1.sh
CLANG_FORMAT ?= clang-format-20
CLANG_TIDY   ?= clang-tidy
override PROJECT := $(value PROJECT)
export IDF_ACTIVATE CLANG_FORMAT CLANG_TIDY PROJECT PORT

.PHONY: help list select current build flash monitor fmt fmt-check tidy lint \
        fmt-all fmt-check-all tidy-all lint-all

help:
	@echo "make list | current                    列出 ESP-IDF 工程或显示当前工程"
	echo "make select PROJECT=相对路径            保存选择，同步 VS Code"
	echo "make build | flash | monitor           编译、烧录或监视串口（可指定 PORT）"
	echo "make fmt | fmt-check | tidy | lint     当前工程格式化、格式检查、命名检查或两项检查"
	echo "make fmt-all | fmt-check-all | tidy-all | lint-all   全仓操作"
	echo "单次指定 PROJECT=相对路径不会改变已保存的选择。"

list select current fmt fmt-check fmt-all fmt-check-all:
	@python3 tools/lab.py $@

build flash monitor:
	@project="$$(python3 tools/lab.py $@)"
	echo "$@  $$project"
	source "$$IDF_ACTIVATE" >/dev/null
	args=()
	if [[ "$@" != build && -n "$$PORT" ]]; then args=(-p "$$PORT"); fi
	idf.py -C "$$project" "$${args[@]}" $@

tidy tidy-all:
	@source "$$IDF_ACTIVATE" >/dev/null
	python3 tools/lab.py $@

lint: fmt-check tidy
lint-all: fmt-check-all tidy-all
