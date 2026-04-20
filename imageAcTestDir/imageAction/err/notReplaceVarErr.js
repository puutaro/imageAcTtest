
imageAction=
	|iAcVar=testTopVar
		?func=icon.rect
		?args=
			type=`aaa${notReplace}cc`
			&width=200
			&height=200
	|iVar=TEST_TOP_VAR
		?onReturn="#{testTopVar}"