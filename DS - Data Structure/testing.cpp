#include <stdio.h>
#include <string.h>

int main(){
	char gameType[10] = "Action";
	char type[10] = "";
	
	strcpy(type, gameType);
	printf("%s\n", type);
	
	
	return 0;
}

/*
anjing, anjinh -> -1
anjing, anjing -> 0
anjing, anjinf -> 1
*/
