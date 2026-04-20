
imageAction=
	|iAcVar=asyncTestTopVar
		?importPath=`${imageAcTestImageActionErrImportDirPath}/isBlankReturnErrWithoutRunPrefix.js`
	|iVar=runAsyncRECT_TEST_SAVE1
		?iIf=aaEaualJudge
		?args=
			&target="aa"
			&matcher="=="
			&value=aa
			&glue="and"
			?await="asyncTestTopVar"
			?func=toast.short
			?args=
				msg=`#{asyncTestTopVar}`
		?iIfEnd=aaEaualJudge