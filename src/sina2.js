(function ($) {

    //#region Defaults

    const DEFAULT_GROUP = '_default';
    const DEFAULT_AMD_LANGUAGE_BASE = './i18n/';
    const DEFAULT_DIR = 'ltr';
    const DEFAULT_DROPDOWN_CSS_CLASS = '';
    const DEFAULT_DROPDOWN_PARENT = $(document.body);
    const DEFAULT_MAXIMUM_INPUT_LENGTH = 0;
    const DEFAULT_MINIMUM_INPUT_LENGTH = 1;
    const DEFAULT_MAXIMUM_SELECTION_LENGTH = 0;
    const DEFAULT_MINIMUM_RESULTS_FOR_SEARCH = 0;
    const DEFAULT_AJAX_DATA_TYPE = 'json';
    const DEFAULT_AJAX_DELAY = 250;
    const DEFAULT_AJAX_CACHE = true;
    const SELECT2_INDEX_DATA_KEY = 'select2Index';
    const DataSources = Object.freeze({
        LOCAL: "LOCAL",
        AJAX: "AJAX",
        OBJECT: "OBJECT"
    });
    const predefinedLanguages = [
        "ar", "bg", "ca", "cs", "da", "de", "el", "en", "es", "et", "eu", "fa",
        "fi", "fr", "gl", "he", "hi", "hr", "hu", "id", "is", "it", "ja", "km", "ko",
        "lt", "lv", "mk", "ms", "nb", "nl", "pl", "pt-BR", "pt", "ro", "ru", "sk", "sl",
        "sr-Cyrl", "sr", "sv", "th", "tr", "uk", "vi", "zh-CN", "zh-TW"
    ];
    const FA_LANGUAGE = {
        errorLoading: function () {
            return "امکان بارگذاری نتایج وجود ندارد.";
        },
        inputTooLong: function (args) {
            const overChars = args.input.length - args.maximum;
            return `لطفاً ${overChars} کاراکتر را حذف کنید.`;
        },
        inputTooShort: function (args) {
            const remainingChars = args.minimum - args.input.length;
            return `لطفاً حداقل ${remainingChars} کاراکتر دیگر وارد کنید.`;
        },
        loadingMore: function () {
            return "در حال بارگذاری موارد بیشتر ...";
        },
        maximumSelected: function (args) {
            return `شما تنها می‌توانید ${args.maximum} مورد را انتخاب کنید.`;
        },
        noResults: function () {
            return "موردی یافت نشد ...";
        },
        searching: function () {
            return "در حال جستجو ...";
        },
        removeAllItems: function () {
            return "همه موارد حذف شد.";
        }
    }
    const SELECT2_OPENING_EVENT = 'select2:opening.disableDataSource';
    const select2DefaultDataKeys = ['select2Id', 'select2', 'select2Index'];

    //#endregion

    //#region Sina2 Attribute Names

    const SINA2_INDEX_ATTR_NAME = 'select2';
    const SINA2_GROUP_ATTR_NAME = 'select2-group';
    const SINA2_NAME_ATTR_NAME = 'select2-name';
    const SINA2_PLACEHOLDER_NAME = 'select2-placeholder';
    const SINA2_ALLOW_CLEAR_ATTR_NAME = 'select2-allow-clear';
    const SINA2_AMD_LANGUAGE_BASE_ATTR_NAME = 'select2-amd-language-base';
    const SINA2_CLOSE_ON_SELECT_ATTR_NAME = 'select2-close-on-select';
    const SINA2_DATA_ATTR_NAME = 'select2-data';
    const SINA2_AJAX_URL_ATTR_NAME = 'select2-ajax-url';
    const SINA2_AJAX_DATA_TYPE_ATTR_NAME = 'select2-ajax-data-type';
    const SINA2_AJAX_DATA_ATTR_NAME = 'select2-ajax-data';
    const SINA2_AJAX_PROCESS_RESULTS_ATTR_NAME = 'select2-ajax-process-results';
    const SINA2_AJAX_DELAY_ATTR_NAME = 'select2-ajax-delay';
    const SINA2_AJAX_TRANSPORT_ATTR_NAME = 'select2-ajax-transport';
    const SINA2_AJAX_CACHE_ATTR_NAME = 'select2-ajax-cache';
    const SINA2_DEBUG_ATTR_NAME = 'select2-debug';
    const SINA2_DIR_ATTR_NAME = 'select2-dir';
    const SINA2_DISABLED_ATTR_NAME = 'select2-disabled';
    const SINA2_DROPDOWN_AUTO_WIDTH_ATTR_NAME = 'select2-dropdown-auto-width';
    const SINA2_DROPDOWN_CSS_CLASS_ATTR_NAME = 'select2-dropdown-css-class';
    const SINA2_DROPDOWN_PARENT_ATTR_NAME = 'select2-dropdown-parent';
    const SINA2_LANGUAGE_ATTR_NAME = 'select2-language';
    const SINA2_MAXIMUM_INPUT_LENGTH_ATTR_NAME = 'select2-maximum-input-length';
    const SINA2_MINIMUM_INPUT_LENGTH_ATTR_NAME = 'select2-minimum-input-length';
    const SINA2_MAXIMUM_SELECTION_LENGTH_ATTR_NAME = 'select2-maximum-selection-length';
    const SINA2_MINIMUM_RESULTS_FOR_SEARCH_ATTR_NAME = 'select2-minimum-results-for-search';
    const SINA2_MULTIPLE_ATTR_NAME = 'select2-multiple';
    const SINA2_SCROLL_AFTER_SELECT_ATTR_NAME = 'select2-scroll-after-select';
    const SINA2_TEMPLATE_RESULT_ATTR_NAME = 'select2-template-result';
    const SINA2_TEMPLATE_SELECTION_ATTR_NAME = 'select2-template-selection';

    const SINA2_SET_ATTR_NAME = 'select2-set-';
    const SINA2_REQUIRED_ATTR_NAME = 'select2-required-';
    const SINA2_DATA_KEY = 'select2';

    //#endregion

    //#region Select2 Attribute Names

    const SELECT2_ALLOW_CLEAR_ATTR_NAME = 'allowClear';
    const SELECT2_AMD_LANGUAGE_BASE_ATTR_NAME = 'amdLanguageBase';
    const SELECT2_CLOSE_ON_SELECT_ATTR_NAME = 'closeOnSelect';
    const SELECT2_DATA_ATTR_NAME = 'data';
    const SELECT2_AJAX_ATTR_NAME = 'ajax';
    const SELECT2_AJAX_URL_ATTR_NAME = 'url';
    const SELECT2_AJAX_DATA_TYPE_ATTR_NAME = 'dataType';
    const SELECT2_AJAX_DATA_ATTR_NAME = 'data';
    const SELECT2_AJAX_PROCESS_RESULTS_ATTR_NAME = 'processResults';
    const SELECT2_AJAX_DELAY_ATTR_NAME = 'delay';
    const SELECT2_AJAX_TRANSPORT_ATTR_NAME = 'transport';
    const SELECT2_AJAX_CACHE_ATTR_NAME = 'cache';
    const SELECT2_DEBUG_ATTR_NAME = 'debug';
    const SELECT2_DIR_ATTR_NAME = 'dir';
    const SELECT2_DISABLED_ATTR_NAME = 'disabled';
    const SELECT2_DROPDOWN_AUTO_WIDTH_ATTR_NAME = 'dropdownAutoWidth';
    const SELECT2_DROPDOWN_CSS_CLASS_ATTR_NAME = 'dropdownCssClass';
    const SELECT2_DROPDOWN_PARENT_ATTR_NAME = 'dropdownParent';
    const SELECT2_LANGUAGE_ATTR_NAME = 'language';
    const SELECT2_MAXIMUM_INPUT_LENGTH_ATTR_NAME = 'maximumInputLength';
    const SELECT2_MINIMUM_INPUT_LENGTH_ATTR_NAME = 'minimumInputLength';
    const SELECT2_MAXIMUM_SELECTION_LENGTH_ATTR_NAME = 'maximumSelectionLength';
    const SELECT2_MINIMUM_RESULTS_FOR_SEARCH_ATTR_NAME = 'minimumResultsForSearch';
    const SELECT2_MULTIPLE_ATTR_NAME = 'multiple';
    const SELECT2_SCROLL_AFTER_SELECT_ATTR_NAME = 'scrollAfterSelect';
    const SELECT2_TEMPLATE_RESULT_ATTR_NAME = 'templateResult';
    const SELECT2_TEMPLATE_SELECTION_ATTR_NAME = 'templateSelection';
    const SELECT2_PLACEHOLDER_ATTR_NAME = 'placeholder';

    //#endregion

    //#region Helpers

    function isInstanceKeyValid(instanceKey) {
        if (!isStringValid(instanceKey)) return false;

        const regex = /^(\d+)_([a-zA-Z0-9_-]+)$/;
        const match = instanceKey.match(regex);

        return match !== null;
    }

    function hasOption($element) {

        if (!$element.is('select')) return false;

        return $element.find('option').filter(function () {
            return $(this).val().trim() !== '';
        }).length > 0;
    }

    function isStringValid(val, nullableCheck = true) {
        return typeof val === "string" && (nullableCheck ? val.trim().length > 0 : true);
    }

    function getBoolean(val, defaultVal = false) {
        if (!isStringValid(val)) return defaultVal;
        if (val.toLowerCase() === "true") return true;
        if (val.toLowerCase() === "false") return false;
        return defaultVal;
    }

    function isArrayDataObject(data) {
        return Array.isArray(data) && data.every(item => typeof item === 'object' && item !== null);
    }

    function getParentInstanceKeyByTargetKey(key, index, group) {
        const targetKey = `${SINA2_SET_ATTR_NAME}${key}`;
        const $elements = $(`[${targetKey}]`);

        const $matched = $elements.filter(function () {
            const $el = $(this);

            const elementGroup = $el.attr(SINA2_GROUP_ATTR_NAME) ?? DEFAULT_GROUP;
            const elementIndex = $el.data(SELECT2_INDEX_DATA_KEY);
            const ctx = Sina2.getInstance(getInstanceKey(elementGroup, elementIndex));

            const attrVal = $el.attr(targetKey);


            if (!attrVal) {
                ctx.logError(`Attribute ${targetKey} not found on element.`);
                return false;
            }

            const parts = attrVal.split(',').map(s => s.trim());
            if (parts.length < 2) {
                ctx.logError(`Attribute ${targetKey} has invalid format. It must be like "index(es), targetProperty" or "functionName, targetProperty".`);
                return false;
            }

            const first = parts[0];
            const isNumeric = !Number.isNaN(Number(first));
            const looksLikeFnName = /^[A-Za-z_$][\w$\.]*$/.test(first);

            let indexes = [];

            if (!isNumeric && looksLikeFnName) {
                try {
                    const res = ctx.executeFunctionByName(first);
                    if (!Array.isArray(res)) {
                        ctx.logError(`${first} must return an array of indexes.`);
                        return false;
                    }
                    indexes = res.map(x => Number(x));
                } catch (err) {
                    ctx.logError(`Error executing ${first}: ${err && err.message ? err.message : err}`);
                    return false;
                }
            } else {
                indexes = parts.slice(0, -1).map(x => Number(x));
            }

            if (indexes.some(i => Number.isNaN(i))) {
                ctx.logError(`${targetKey} attribute's indexes are not valid numbers.`);
                return false;
            }

            return indexes.includes(Number(index)) && elementGroup === group;
        }).first();

        const targetIndex = $matched.attr(SINA2_INDEX_ATTR_NAME);
        const targetGroup = $matched.attr(SINA2_GROUP_ATTR_NAME) ?? DEFAULT_GROUP;

        if (targetIndex == null) return null;

        return getInstanceKey(targetGroup, targetIndex) ?? null;
    }

    function getParentNameByTargetKey(key, index, group) {
        const targetKey = `${SINA2_SET_ATTR_NAME}${key}`;
        const $elements = $(`[${targetKey}]`);

        const $matched = $elements.filter(function () {
            const $el = $(this);

            const elementGroup = $el.attr(SINA2_GROUP_ATTR_NAME) ?? DEFAULT_GROUP;
            const elementIndex = $el.data(SELECT2_INDEX_DATA_KEY);
            const ctx = Sina2.getInstance(getInstanceKey(elementGroup, elementIndex));

            const attrVal = $el.attr(targetKey);


            if (!attrVal) {
                ctx.logError(`Attribute ${targetKey} not found on element.`);
                return false;
            }

            const parts = attrVal.split(',').map(s => s.trim());
            if (parts.length < 2) {
                ctx.logError(`Attribute ${targetKey} has invalid format. It must be like "index(es), targetProperty" or "functionName, targetProperty".`);
                return false;
            }

            const first = parts[0];
            const isNumeric = !Number.isNaN(Number(first));
            const looksLikeFnName = /^[A-Za-z_$][\w$\.]*$/.test(first);

            let indexes = [];

            if (!isNumeric && looksLikeFnName) {
                try {
                    const res = ctx.executeFunctionByName(first);
                    if (!Array.isArray(res)) {
                        ctx.logError(`${first} must return an array of indexes.`);
                        return false;
                    }
                    indexes = res.map(x => Number(x));
                } catch (err) {
                    ctx.logError(`Error executing ${first}: ${err && err.message ? err.message : err}`);
                    return false;
                }
            } else {
                indexes = parts.slice(0, -1).map(x => Number(x));
            }

            if (indexes.some(i => Number.isNaN(i))) {
                ctx.logError(`${targetKey} attribute's indexes are not valid numbers.`);
                return false;
            }

            return indexes.includes(Number(index)) && elementGroup === group;
        }).first();

        return $matched.attr(SINA2_NAME_ATTR_NAME) || null;
    }

    function toPascalCase(str) {
        if (typeof str !== "string" || str.trim().length === 0) {
            return "";
        }

        return str
            .replace(/([a-z])([A-Z])/g, "$1 $2")
            .replace(/[_\-\s]+/g, " ")
            .trim()
            .split(" ")
            .filter(Boolean)
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join("");
    }

    function normalizeValuesToArray(obj) {
        const result = {};

        Object.entries(obj).forEach(([key, value]) => {

            let newKey = key.startsWith("select2")
                ? key.slice("select2".length)
                : key;

            newKey = newKey.charAt(0).toLowerCase() + newKey.slice(1);

            result[newKey] = value;
        });

        return result;
    }

    function getNextAvailableIndex(group = DEFAULT_GROUP) {

        const indexes = Object.values(Sina2.instances)
            .filter(instance => instance.getGroup() === group)
            .map(instance => instance.getIndex())
            .filter(idx => !isNaN(idx))
            .sort((a, b) => a - b);

        let nextIndex = 1;
        for (let i = 0; i < indexes.length; i++) {
            if (indexes[i] !== nextIndex) {
                break;
            }
            nextIndex++;
        }

        return nextIndex;
    }

    function getInstanceKey(group, index) {
        return `${index}_${group}`;
    }

    //#endregion

    class Sina2 {

        static instances = {};
        #element;

        constructor($element) {
            this.#element = $element;
            this.options = {};

            this.setIndex();
            Sina2.setInstance(this.generateInstanceKey(), this);

            this.setup();
            this.init();

            this.initEvents();
        }

        //#region Loggers

        logBase() {
            const elementGroup = this.getAttribute(SINA2_GROUP_ATTR_NAME);
            const elementName = this.getAttribute(SINA2_NAME_ATTR_NAME);
            const elementIndex = this.getIndex();

            const name = isStringValid(elementName) ? elementName : '-';
            const group = isStringValid(elementGroup) ? elementGroup : DEFAULT_GROUP;
            const index = elementIndex >= 0 && elementIndex ? elementIndex : '-';

            return `\n select2 name : ${name} \n group : ${group} \n index : ${index}`;
        }

        logError(message) {
            console.error(`[Sina2][Error] ${message}\n${this.logBase()}`);
        }

        logWarning(message) {
            console.warn(`[Sina2][Warning] ${message}\n${this.logBase()}`);
        }

        //#endregion

        //#region Instance Manager

        static getInstance(instanceKey) {
            return Sina2.instances[instanceKey] || null;
        }

        static getSameGroupInstance(index, group = DEFAULT_GROUP) {
            return Sina2.instances[getInstanceKey(group, index)] || null;
        }

        static getInstanceByTargetKey(targetKey, index, group) {
            const elementInstanceKey = getParentInstanceKeyByTargetKey(targetKey, index, group);
            return this.getInstance(elementInstanceKey);
        }

        static setInstance(instanceKey, instance) {
            if (isInstanceKeyValid(instanceKey)) {
                Sina2.instances[instanceKey] = instance;
            }
        }

        generateInstanceKey() {
            const index = this.getData(SELECT2_INDEX_DATA_KEY);
            const group = this.getGroup();
            return getInstanceKey(group, index);
        }

        //#endregion

        //#region Events

        onParentChange() {
            this.clearSelect2();
            this.setupRequiredFields();
        }

        onChange() {
            this.clearTargetValues();
            this.triggerChildrenEvents();
        }

        initEvents() {
            const $el = this.getElement();
            $el.on('change', this.onChange.bind(this));
            $el.on('select2:unselect', this.onChange.bind(this));
        }

        //#endregion

        //#region Utilities

        getSelectedData(field = null) {
            const $el = this.getElement();
            const dataArray = $el.select2('data');
            const isMultiple = $el.prop("multiple") === true;

            if (isMultiple) {
                if (!field)
                    return dataArray.length > 0 ? dataArray : [];
                else
                    return dataArray
                        .map(item => item[field])
                        .filter(value => value !== undefined);
            }
            else {
                if (!field)
                    return dataArray.length > 0 ? dataArray[0] : null;
                else {
                    const value = dataArray.length > 0 ? dataArray[0][field] : undefined;
                    return value !== undefined ? value : null;
                }
            }
        }

        getOptionsAsObject() {
            const $el = this.getElement();
            const options = [];

            $el.find('option').each((i, opt) => {
                const $opt = $(opt);
                const val = $opt.val();
                const selected = $opt.prop('selected') === true;

                const obj = { id: val, text: $opt.text(), selected: selected };

                const dataset = opt.dataset;
                for (const key in dataset) {
                    if (dataset.hasOwnProperty(key)) {
                        obj[key] = dataset[key];
                    }
                }

                options.push(obj);
            });

            $el.empty();

            return options;
        }

        getData(key) {
            return this.getElement().data(key);
        }

        setData(key, value) {
            this.getElement().data(key, value);
        }

        getAttribute(key) {
            const val = this.#element.attr(key);
            return val != null ? val.toString() : '';
        }

        getAttributes(filter = null) {
            const attrs = Array.from(this.getElement()[0].attributes);

            if (filter != null)
                return attrs.filter(filter);

            return attrs;
        }

        getElement() {
            return this.#element;
        }

        getOptions() {
            return this.options;
        }

        setOption(key, value) {
            this.options[key] = value;
        }

        clearSelect2() {
            this.getElement().val(null).trigger('change');
        }

        setIndex() {
            const group = this.getGroup();
            const userIndex = Number(this.getAttribute(SINA2_INDEX_ATTR_NAME));
            const index = userIndex > 0 ? userIndex : getNextAvailableIndex(group);
            this.getElement().data(SELECT2_INDEX_DATA_KEY, index);
        }

        getIndex() {
            return Number(this.getElement().data(SELECT2_INDEX_DATA_KEY));
        }

        getGroup() {
            const group = this.getAttribute(SINA2_GROUP_ATTR_NAME);
            return isStringValid(group) ? group : DEFAULT_GROUP;
        }

        executeFunctionByName(funcString, ...params) {

            if (!isStringValid(funcString)) return null;

            let fnName = funcString.trim();
            let args = [];

            const match = fnName.match(/^([a-zA-Z0-9_$]+)\((.*)\)$/);
            if (match) {
                fnName = match[1];
                const argsStr = match[2];

                args = argsStr.split(',').map(a => a.trim()).map(a => {
                    try { return JSON.parse(a); } catch { return a; }
                });
            } else {
                args = params;
            }

            const func = window[fnName];
            if (typeof func === "function") {
                return func(...args);
            } else {
                this.logError(`"${fnName}" is not a function or not defined`);
                return null;
            }
        }

        getFunctionByName(funcString) {
            if (!isStringValid(funcString)) return null;

            const fnName = funcString.trim().replace(/\(.*\)/, '');
            const func = window[fnName];

            return typeof func === 'function' ? func : null;
        }


        //#endregion

        //#region Required Data / Validation

        setRequiredData(key, data) {
            this.getElement().data(SINA2_DATA_KEY + key, data);
        }

        getRequiredData(key) {
            return this.getElement().data(SINA2_DATA_KEY + toPascalCase(key));
        }

        clearRequiredData(key) {
            this.getElement().data(SINA2_DATA_KEY + toPascalCase(key), null);
        }

        getAllRequiredData() {
            const allData = this.getElement().data();
            const data = Object.fromEntries(
                Object.entries(allData).filter(([key]) => key.startsWith(SINA2_DATA_KEY) && !select2DefaultDataKeys.includes(key)));

            return normalizeValuesToArray(data);
        }

        isRequiredDataValid(key) {
            return this.getRequiredData(key) != null;
        }

        getFirstRequiredValidationError() {
            const requiredAttributes = this.getAttributes(attr =>
                attr.name.startsWith(SINA2_REQUIRED_ATTR_NAME)
            );

            if (requiredAttributes.length < 0) return null;

            const invalidAttr = requiredAttributes.find(attr => !this.isRequiredDataValid(attr.name.split('-')[2].trim()));
            if (!invalidAttr) return null;

            const requiredAttrKey = invalidAttr.name.trim().split('-')[2];
            const parentName = getParentNameByTargetKey(
                requiredAttrKey,
                this.getIndex(),
                this.getGroup()
            );

            return isStringValid(parentName)
                ? `ابتدا ${parentName} را انتخاب کنید ...`
                : null;
        }


        clearTargetValues() {
            const setAttributes = this.getAttributes(attr =>
                attr.name.startsWith(SINA2_SET_ATTR_NAME)
            );

            if (setAttributes.length < 1) return;

            const ctx = this;
            setAttributes.forEach(attr => {
                const parts = attr.value.split(',').map(s => s.trim());
                const group = this.getGroup();
                const targetKey = attr.name.split('-')[2];

                if (parts.length < 2) {
                    ctx.logError(`Attribute ${targetKey} has invalid format. It must be like "index(es), targetProperty" or "functionName, targetProperty".`);
                    return false;
                }

                const first = parts[0];
                const isNumeric = !Number.isNaN(Number(first));
                const looksLikeFnName = /^[A-Za-z_$][\w$\.]*$/.test(first);

                let indexes = [];

                if (!isNumeric && looksLikeFnName) {
                    try {
                        const res = ctx.executeFunctionByName(first);
                        if (!Array.isArray(res)) {
                            ctx.logError(`${first} must return an array of indexes.`);
                            return false;
                        }
                        indexes = res.map(x => Number(x));
                    } catch (err) {
                        ctx.logError(`Error executing ${first}: ${err && err.message ? err.message : err}`);
                        return false;
                    }
                } else {
                    indexes = parts.slice(0, -1).map(x => Number(x));
                }

                if (indexes.some(i => Number.isNaN(i))) {
                    ctx.logError(`${attr.name} attribute's indexes are not valid numbers.`);
                    return false;
                }

                indexes.forEach(index => {
                    const $targetInstance = Sina2.getSameGroupInstance(index, group);
                    if ($targetInstance) {
                        $targetInstance.clearRequiredData(targetKey);
                    }
                });

            });
        }

        triggerChildrenEvents() {
            const setAttributes = this.getAttributes(attr =>
                attr.name.startsWith(SINA2_SET_ATTR_NAME)
            );

            if (setAttributes.length < 1) return;

            const ctx = this;
            const seenIndexes = new Set();
            setAttributes.forEach(attr => {
                const parts = attr.value.split(',').map(s => s.trim());
                const group = this.getGroup();

                if (parts.length < 2) {
                    ctx.logError(`Attribute ${targetKey} has invalid format. It must be like "index(es), targetProperty" or "functionName, targetProperty".`);
                    return false;
                }

                const first = parts[0];
                const isNumeric = !Number.isNaN(Number(first));
                const looksLikeFnName = /^[A-Za-z_$][\w$\.]*$/.test(first);

                let indexes = [];

                if (!isNumeric && looksLikeFnName) {
                    try {
                        const res = ctx.executeFunctionByName(first);
                        if (!Array.isArray(res)) {
                            ctx.logError(`${first} must return an array of indexes.`);
                            return false;
                        }
                        indexes = res.map(x => Number(x));
                    } catch (err) {
                        ctx.logError(`Error executing ${first}: ${err && err.message ? err.message : err}`);
                        return false;
                    }
                } else {
                    indexes = parts.slice(0, -1).map(x => Number(x));
                }

                if (indexes.some(i => Number.isNaN(i))) {
                    ctx.logError(`${attr.name} attribute's indexes are not valid numbers.`);
                    return false;
                }

                indexes.forEach(index => {
                    if (!seenIndexes.has(index)) {
                        seenIndexes.add(index);

                        const targetInstance = Sina2.getSameGroupInstance(index, group);
                        if (targetInstance) {
                            targetInstance.onParentChange();
                        }
                    }
                });
            });
        }

        //#endregion

        //#region Data Source

        getDataSourceType() {
            const ajaxMode = isStringValid(this.getAttribute(SINA2_AJAX_URL_ATTR_NAME));
            const objectMode = isStringValid(this.getAttribute(SINA2_DATA_ATTR_NAME));
            const localMode = hasOption(this.getElement());

            if (!ajaxMode && !localMode && !objectMode)
                return null;

            if (ajaxMode)
                return DataSources.AJAX;

            if (objectMode)
                return DataSources.Object;

            if (localMode)
                return DataSources.LOCAL;
        }

        isDataSourceValid() {
            const result = this.getDataSourceType();

            if (result === DataSources.AJAX || result === DataSources.LOCAL || result === DataSources.OBJECT)
                return true;

            return false;
        }


        setupDataSource(requiredData) {

            if (!this.isDataSourceValid()) {
                this.logError('The data source must be in only one mode: either local, AJAX, or object data mode.');
                return;
            }

            this.enableDataSource();

            const dataType = this.getDataSourceType();
            switch (dataType) {

                case DataSources.AJAX: {
                    this.setupAjax(requiredData);
                    break;
                }

                case DataSources.OBJECT: {
                    this.setupObjectData(requiredData);
                    break;
                }

                case DataSources.LOCAL: {
                    this.setupLocalData(requiredData);
                    break;
                }

                default: {
                    this.logError('No data source found.');
                    return;
                }
            }
        }


        setupAjax(requiredData) {
            const url = this.getAttribute(SINA2_AJAX_URL_ATTR_NAME);
            if (isStringValid(url)) {

                const dataType = this.getAttribute(SINA2_AJAX_DATA_TYPE_ATTR_NAME);
                const data = this.getAttribute(SINA2_AJAX_DATA_ATTR_NAME);
                const processResults = this.getAttribute(SINA2_AJAX_PROCESS_RESULTS_ATTR_NAME);
                const delay = this.getAttribute(SINA2_AJAX_DELAY_ATTR_NAME);
                const transport = this.getAttribute(SINA2_AJAX_TRANSPORT_ATTR_NAME);
                const cache = this.getAttribute(SINA2_AJAX_CACHE_ATTR_NAME);

                const ajaxOptions = {
                    [SELECT2_AJAX_URL_ATTR_NAME]: url,
                    [SELECT2_AJAX_DATA_TYPE_ATTR_NAME]: isStringValid(dataType) ? dataType : DEFAULT_AJAX_DATA_TYPE,
                    [SELECT2_AJAX_DELAY_ATTR_NAME]: isStringValid(delay) ? Number(delay) : DEFAULT_AJAX_DELAY,
                    [SELECT2_AJAX_CACHE_ATTR_NAME]: getBoolean(cache, DEFAULT_AJAX_CACHE)
                };

                const dataFn = this.handleAjaxData(data, requiredData);
                if (dataFn) {
                    ajaxOptions[SELECT2_AJAX_DATA_ATTR_NAME] = dataFn;
                }

                const processResultsFn = this.getFunctionByName(processResults);
                if (processResultsFn) {
                    ajaxOptions[SELECT2_AJAX_PROCESS_RESULTS_ATTR_NAME] = processResultsFn;
                }

                const transportFn = this.getFunctionByName(transport);
                if (transportFn) {
                    ajaxOptions[SELECT2_AJAX_TRANSPORT_ATTR_NAME] = transportFn;
                }

                this.setOption(SELECT2_AJAX_ATTR_NAME, ajaxOptions);
            }
            else {
                this.logError('Ajax url is not valid');
            }
        }

        setupObjectData(requiredData) {
            const dataCallbackName = this.getAttribute(SINA2_DATA_ATTR_NAME);
            const data = this.handleObjectData(this.executeFunctionByName(dataCallbackName), requiredData);
            if (isArrayDataObject(data)) {
                this.setOption(SELECT2_DATA_ATTR_NAME, data);
            } else {
                this.logError("Data function didn't return an array of objects");
            }
        }

        setupLocalData(requiredData) {
            const data = this.handleObjectData(this.getOptionsAsObject(), requiredData);
            if (isArrayDataObject(data)) {
                this.setOption(SELECT2_DATA_ATTR_NAME, data);
            } else {
                this.logWarning("No valid HTML options found for local data.");
            }
        }


        enableDataSource() {
            const $el = this.getElement();
            $el.off(SELECT2_OPENING_EVENT);
        }

        disableDataSource() {
            const $el = this.getElement();
            $el.off(SELECT2_OPENING_EVENT);
            $el.on(SELECT2_OPENING_EVENT, function (e) {
                e.preventDefault();
            });
        }


        handleAjaxData(dataFunc, requiredData) {
            return (params) => {
                let finalResult = null;
                const result = this.executeFunctionByName(dataFunc, params);

                if (result == null) {

                    if (typeof result !== 'object')
                        this.logError('The ajax data function must return an object of ajax options.');

                    const defaultData = {
                        term: params?.term || '',
                        page: params?.page || 1
                    };

                    if (Object.keys(requiredData).length > 0) {
                        finalResult = Object.assign({}, defaultData, requiredData || {});
                        return finalResult != {} ? finalResult : null;
                    }

                    return defaultData;
                }

                finalResult = Object.assign({}, result, requiredData);
                return finalResult != {} ? finalResult : null;
            }
        }

        handleObjectData(data, requiredData) {

            if (!Array.isArray(data) || !data.length) return [];

            if (!requiredData || Object.keys(requiredData).length === 0) return data;

            return data.filter(item => {
                return Object.entries(requiredData).every(([key, value]) => {
                    if (value === undefined || value === null) return true;

                    const itemVal = item[key];

                    if (Array.isArray(value)) {
                        if (Array.isArray(itemVal)) {
                            return itemVal.some(v => value.includes(v));
                        } else {
                            return value.includes(itemVal);
                        }
                    } else {
                        if (Array.isArray(itemVal)) {
                            return itemVal.includes(value);
                        } else {
                            return itemVal === value;
                        }
                    }
                });
            });
        }

        //#endregion 

        //#region Core

        setupAllowClear() {
            const attrVal = getBoolean(this.getAttribute(SINA2_ALLOW_CLEAR_ATTR_NAME));
            this.setOption(SELECT2_ALLOW_CLEAR_ATTR_NAME, attrVal);
        }

        setupAmdLanguageBase() {
            const attrVal = this.getAttribute(SINA2_AMD_LANGUAGE_BASE_ATTR_NAME);
            if (isStringValid(attrVal))
                this.setOption(SELECT2_AMD_LANGUAGE_BASE_ATTR_NAME, attrVal);
            else
                this.setOption(SELECT2_AMD_LANGUAGE_BASE_ATTR_NAME, DEFAULT_AMD_LANGUAGE_BASE);
        }

        setupCloseOnSelect() {
            const attrVal = getBoolean(this.getAttribute(SINA2_CLOSE_ON_SELECT_ATTR_NAME), true);
            this.setOption(SELECT2_CLOSE_ON_SELECT_ATTR_NAME, attrVal);
        }

        setupDebug() {
            const attrVal = getBoolean(this.getAttribute(SINA2_DEBUG_ATTR_NAME));
            this.setOption(SELECT2_DEBUG_ATTR_NAME, attrVal);
        }

        setupDir() {
            const attrVal = this.getAttribute(SINA2_DIR_ATTR_NAME);
            if (isStringValid(attrVal))
                this.setOption(SELECT2_DIR_ATTR_NAME, attrVal);
            else
                this.setOption(SELECT2_DIR_ATTR_NAME, DEFAULT_DIR);
        }

        setupDisabled() {
            const attrVal = getBoolean(this.getAttribute(SINA2_DISABLED_ATTR_NAME));
            this.setOption(SELECT2_DISABLED_ATTR_NAME, attrVal)
        }

        setupDropdownCssClass() {
            const attrVal = this.getAttribute(SINA2_DROPDOWN_CSS_CLASS_ATTR_NAME);
            if (isStringValid(attrVal))
                this.setOption(SELECT2_DROPDOWN_CSS_CLASS_ATTR_NAME, attrVal);
            else
                this.setOption(SELECT2_DROPDOWN_CSS_CLASS_ATTR_NAME, DEFAULT_DROPDOWN_CSS_CLASS);
        }

        setupDropdownParent() {
            const attrVal = this.getAttribute(SINA2_DROPDOWN_PARENT_ATTR_NAME);

            if (isStringValid(attrVal))
                this.setOption(SELECT2_DROPDOWN_PARENT_ATTR_NAME, $(attrVal));
            else
                this.setOption(SELECT2_DROPDOWN_PARENT_ATTR_NAME, DEFAULT_DROPDOWN_PARENT);
        }

        setupLanguage() {
            const languageResult = this.getAttribute(SINA2_LANGUAGE_ATTR_NAME);
            if (!isStringValid(languageResult)) return;

            if (predefinedLanguages.includes(languageResult)) {
                if (languageResult == 'fa') {
                    this.setOption(SELECT2_LANGUAGE_ATTR_NAME, FA_LANGUAGE);
                }
                else {
                    this.setOption(SELECT2_LANGUAGE_ATTR_NAME, languageResult);
                }
            }
            else {
                const result = this.executeFunctionByName(languageResult);

                if (result && typeof result === 'object' && !Array.isArray(result)) {
                    const allFunctions = Object.values(result).every(val => typeof val === 'function');
                    if (allFunctions) {
                        this.setOption(SELECT2_LANGUAGE_ATTR_NAME, result);
                    } else {
                        this.logError(`Language function "${languageResult}" must return an object where all values are functions.`);
                    }
                } else {
                    this.logError(`Language function "${languageResult}" must return an object.`);
                }
            }
        }

        setupMaximumInputLength() {
            const attrVal = Number(this.getAttribute(SINA2_MAXIMUM_INPUT_LENGTH_ATTR_NAME));
            if (!isNaN(attrVal) && attrVal >= 0)
                this.setOption(SELECT2_MAXIMUM_INPUT_LENGTH_ATTR_NAME, attrVal)
            else
                this.setOption(SELECT2_MAXIMUM_INPUT_LENGTH_ATTR_NAME, DEFAULT_MAXIMUM_INPUT_LENGTH)
        }

        setupMinimumInputLength() {
            const attrVal = Number(this.getAttribute(SINA2_MINIMUM_INPUT_LENGTH_ATTR_NAME));
            if (!isNaN(attrVal) && attrVal >= 0)
                this.setOption(SELECT2_MINIMUM_INPUT_LENGTH_ATTR_NAME, attrVal)
            else
                this.setOption(SELECT2_MINIMUM_INPUT_LENGTH_ATTR_NAME, DEFAULT_MINIMUM_INPUT_LENGTH)
        }

        setupMaximumSelectionLength() {
            const attrVal = Number(this.getAttribute(SINA2_MAXIMUM_SELECTION_LENGTH_ATTR_NAME));
            if (attrVal && attrVal > 0)
                this.setOption(SELECT2_MAXIMUM_SELECTION_LENGTH_ATTR_NAME, attrVal)
            else
                this.setOption(SELECT2_MAXIMUM_SELECTION_LENGTH_ATTR_NAME, DEFAULT_MAXIMUM_SELECTION_LENGTH)
        }

        setupMinimumResultsForSearch() {
            const attrVal = Number(this.getAttribute(SINA2_MINIMUM_RESULTS_FOR_SEARCH_ATTR_NAME));
            if (attrVal && attrVal > 0)
                this.setOption(SELECT2_MINIMUM_RESULTS_FOR_SEARCH_ATTR_NAME, attrVal)
            else
                this.setOption(SELECT2_MINIMUM_RESULTS_FOR_SEARCH_ATTR_NAME, DEFAULT_MINIMUM_RESULTS_FOR_SEARCH)
        }

        setupMultiple() {
            const attrVal = getBoolean(this.getAttribute(SINA2_MULTIPLE_ATTR_NAME));
            this.setOption(SELECT2_MULTIPLE_ATTR_NAME, attrVal);
        }

        setupScrollAfterSelect() {
            const attrVal = getBoolean(this.getAttribute(SINA2_SCROLL_AFTER_SELECT_ATTR_NAME));
            this.setOption(SELECT2_SCROLL_AFTER_SELECT_ATTR_NAME, attrVal);
        }

        setupTemplateResult() {
            const callbackName = this.getAttribute(SINA2_TEMPLATE_RESULT_ATTR_NAME);
            if (!isStringValid(callbackName)) return;

            const func = this.getFunctionByName(callbackName);
            if (typeof func === 'function') {
                this.setOption(SELECT2_TEMPLATE_RESULT_ATTR_NAME, func);
            } else {
                this.logError(`TemplateResult "${callbackName}" is not a function`);
            }
        }

        setupTemplateSelection() {
            const callbackName = this.getAttribute(SINA2_TEMPLATE_SELECTION_ATTR_NAME);
            if (!isStringValid(callbackName)) return;

            const func = this.getFunctionByName(callbackName);
            if (typeof func === 'function') {
                this.setOption(SELECT2_TEMPLATE_SELECTION_ATTR_NAME, func);
            } else {
                this.logError(`TemplateSelection "${callbackName}" is not a function`)
            }
        }

        setupPlaceholder(customPlaceholder = null) {
            const placeholderValue = this.getAttribute(SINA2_PLACEHOLDER_NAME);
            if (isStringValid(customPlaceholder))
                this.setOption(SELECT2_PLACEHOLDER_ATTR_NAME, customPlaceholder);
            else if (isStringValid(placeholderValue, false))
                this.setOption(SELECT2_PLACEHOLDER_ATTR_NAME, placeholderValue);
            else
                this.logError('Placeholder value is not valid');
        }

        setupTargetItems() {

            const targetAttributes = this.getAttributes(attr => attr.name.startsWith(SINA2_SET_ATTR_NAME));
            if (targetAttributes.length === 0) return;

            const ctx = this;

            targetAttributes.forEach(attr => {

                const targetKey = attr.name.trim().split('-')[2];
                const parts = attr.value.split(',').map(p => p.trim());

                if (parts.length < 2) {
                    ctx.logError(`Attribute ${targetKey} has invalid format. It must be like "index(es), targetProperty" or "functionName, targetProperty".`);
                    return;
                }

                const first = parts[0];
                const targetProp = parts[parts.length - 1];
                const targetValue = ctx.getSelectedData(targetProp);

                const isNumeric = !Number.isNaN(Number(first));
                const looksLikeFnName = /^[A-Za-z_$][\w$\.]*$/.test(first);

                let indexes = [];

                if (!isNumeric && looksLikeFnName) {
                    try {
                        const res = ctx.executeFunctionByName(first);
                        if (!Array.isArray(res)) {
                            ctx.logError(`${first} must return an array of indexes.`);
                            return;
                        }
                        indexes = res.map(x => Number(x));
                    } catch (err) {
                        ctx.logError(`Error executing ${first}: ${err && err.message ? err.message : err}`);
                        return;
                    }
                } else {
                    indexes = parts.slice(0, -1).map(x => Number(x));
                }

                if (indexes.some(i => Number.isNaN(i))) {
                    ctx.logError(`${attr.name} attribute's indexes are not valid numbers.`);
                    return;
                }

                if (!isStringValid(targetKey)) {
                    ctx.logError(`One of the set target attribute's value is not valid. it must be like 'select2-set-*'.`);
                    return;
                }

                const hasInvalidItem =
                    targetValue == null ||
                    (Array.isArray(targetValue)
                        ? targetValue.length === 0 || targetValue.some(v => v === "")
                        : targetValue === "");

                if (hasInvalidItem) return;

                indexes.forEach(index => {
                    const targetInstance = Sina2.getSameGroupInstance(index, ctx.getGroup());
                    targetInstance.setRequiredData(toPascalCase(targetKey), targetValue);
                });
            });
        }

        setupRequiredFields() {

            const requiredAttributes = this.getAttributes(attr => attr.name.startsWith(SINA2_REQUIRED_ATTR_NAME));
            if (requiredAttributes.length > 0) {
                requiredAttributes.forEach(attr => {

                    const requiredAttrKey = attr.name.trim().split('-')[2];
                    if (!this.isRequiredDataValid(requiredAttrKey)) {
                        const index = this.getIndex();
                        const group = this.getGroup();

                        const parent = Sina2.getInstanceByTargetKey(requiredAttrKey, index, group);
                        if (parent)
                            parent.setupTargetItems();
                    }
                });
            }

            const notValidDataMessage = this.getFirstRequiredValidationError();
            if (!notValidDataMessage) {
                const requiredData = this.getAllRequiredData();
                this.setupDataSource(requiredData);
                this.setupPlaceholder();
            }
            else {
                this.disableDataSource();
                this.setupPlaceholder(notValidDataMessage);
            }

            this.reinit();
        }


        init() {
            const options = this.getOptions();
            this.getElement().select2(options);
        }

        destroy() {
            const $el = this.getElement();
            if ($el.data('select2')) {
                $el.select2('destroy');
            }
        }

        reinit() {
            this.destroy();
            this.init();
        }

        setup() {
            this.setupAllowClear();
            this.setupAmdLanguageBase();
            this.setupCloseOnSelect();
            this.setupDebug();
            this.setupDir();
            this.setupDisabled();
            this.setupDropdownCssClass();
            this.setupDropdownParent();
            this.setupLanguage();
            this.setupMaximumInputLength();
            this.setupMinimumInputLength();
            this.setupMaximumSelectionLength();
            this.setupMinimumResultsForSearch();
            this.setupMultiple();
            this.setupScrollAfterSelect();
            this.setupTemplateResult();
            this.setupTemplateSelection();
            this.setupPlaceholder();
            this.setupRequiredFields();
        }

        //#endregion
    }

    $.fn.Sina2 = function () {

        if (this.length === 0) {
            console.warn(`[Sina2][Warning] No elements found for Sina2`);
            return this;
        }

        const groups = {};
        this.each(function () {
            const $element = $(this);

            const group = $element.attr(SINA2_GROUP_ATTR_NAME) || DEFAULT_GROUP;
            const index = Number($element.attr(SINA2_INDEX_ATTR_NAME));

            if (!groups[group])
                groups[group] = [];

            if (group === DEFAULT_GROUP || !group)
                groups[group].push({ $element, index: 0 });
            else
                groups[group].push({ $element, index });
        });

        const groupKeys = Object.keys(groups).filter(g => g !== DEFAULT_GROUP);
        groupKeys.push(DEFAULT_GROUP);

        groupKeys.forEach(group => {
            if (Array.isArray(groups[group])) {
                groups[group]
                    .sort((a, b) => a.index - b.index)
                    .forEach(item => {
                        const wrapper = new Sina2(item.$element);
                    });
            }
        });



        return this;
    }

}(jQuery));