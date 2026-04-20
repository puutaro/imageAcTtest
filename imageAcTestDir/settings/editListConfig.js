

settingImport=
	?importPath=
		// `${imageAcTestImageActionNormalDirPath}/imageActionNormal.js`
		// `${imageAcTestImageActionNormalDirPath}/imageActionReturnNormal.js`
		// `${imageAcTestImageActionErrDirPath}/awaitNoAsyncVarErr.js`
		// 	`${imageAcTestImageActionErrDirPath}/duplicateAwaitVarsErr.js`
		// `${imageAcTestImageActionErrDirPath}/isGlobalVarNameNotLastErrWithoutRunPrefix.js`
		// `${imageAcTestImageActionErrDirPath}/globalVarReturnNullErr.js`
		// 	`${imageAcTestImageActionErrDirPath}/notAwaitAfterAsyncVarErr.js`
		// 	`${imageAcTestImageActionErrDirPath}/notAwaitAsyncVarErr.js`
		// `${imageAcTestImageActionErrDirPath}/notAwaitInAsyncVarErr.js`
		// `${imageAcTestImageActionErrDirPath}/notExistImportPath.js`
		// `${imageAcTestImageActionErrDirPath}/notExistReturnOrFunc.js`
		// `${imageAcTestImageActionErrDirPath}/notDefinitionVarErr.js`
		// 	`${imageAcTestImageActionErrDirPath}/shadowTopLevelVarErr.js`
		// `${imageAcTestImageActionErrDirPath}/notReplaceVarErr.js`
		// `${imageAcTestImageActionErrDirPath}/isIrregularVarNameErr.js`
		// `${imageAcTestImageActionErrDirPath}/isNotBeforeDefinitionInReturnErr.js`
		// 	`${imageAcTestImageActionErrDirPath}/isBlankReturnErrWithoutRunPrefix.js`
		`${imageAcTestImageActionErrDirPath}/isCircleImportErr.js`
		// settingAcTestSettingActionErrDirPath
		// notReplaceVarErr.js
		// imageAcTestImageActionNormalDirPath
		// imageAcTestImageActionErrDirPath
	?suffix=",".impEND

list=
	mapListPath=`${imageAcTestMapListPath}`
	// |compMapListPath=`file://${newEditListSettingPath}`
	|viewLayoutPath=`${imageAcTestViewLayoutPath}`
	|defaultFrameTag="secondTest"
	|sortType=lastUpdate
	// |prefix=map&next
	// |suffix=.tsv&.txt
	,

layout=
	col=1
	|onReverseLayout=ON
	|editByDrag=
		editByDragDisable=ON
	|margin=10
	|innerPadding=10
	|elevation=0
			// 5
	// |radius=10
	|onClickUpdate=OFF,

searchBox=
	visible=OFF,

// titleLayoutPath=
// 	`${settingAcTestTitleLayoutPath}`,

delete=
	|onDeleteFile=ON
	|withJsAction=`
		func=jsToast.short
		?args=
			msg="aa"
		`
	,