
imageAction=
	|iVar=runAsyncMakeRect1
		?iIf=aaEaualJudge
		?args=
			&target="aa"
			&matcher="=="
			&value=aa
			&glue="and"
		?iIfEnd=aaEaualJudge
	|iVar=runRectTestSave1
		?await=runAsyncMakeRect1
