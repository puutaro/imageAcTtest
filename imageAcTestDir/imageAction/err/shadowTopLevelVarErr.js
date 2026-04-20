
imageAction=
	|iAcVar=asyncTestTopVar
		?importPath=`${imageAcTestImageActionErrImportDirPath}/shadowTopLevelVarErr.js`
	|iVar=runAsyncRECT_TEST_SAVE1
		?iIf=aaEaualJudge
		?args=
			&target="aa"
			&matcher="=="
			&value=aa
			&glue="and"
			?await="asyncTestTopVar"
			?func=debug.reflect
			?args=
				msg=`#{asyncTestTopVar}`
		?iIfEnd=aaEaualJudge