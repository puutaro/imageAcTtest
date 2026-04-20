

imageAction=
	|iAcVar=asyncRECT_TEST_SAVE1
		?importPath=`${imageAcTestImageActionErrImportDirPath}/globalVarNameNotLastErrWithoutRunPrefix.js`
	|iVar=runAsyncRECT_TEST_SAVE
		?await="asyncRECT_TEST_SAVE1"
		?iIf=aaEaualJudge
		?args=
			&target="aa"
			&matcher="=="
			&value=aa
			&glue="and"
			?func=file.save
			?args=
				savePath="/storage/emulated/0/Documents/cmdclick/AppDir/default/iDebug/irect1.png"
				&bitmapVarName=`#{asyncRECT_TEST_SAVE1}`
		?iIfEnd=aaEaualJudge