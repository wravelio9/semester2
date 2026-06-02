#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct node{
	char title[26], type[10];
	int stock;
	int height;
	node *left, *right;
};

int max(int a, int b){
	if(a < b) return b;
	return a;
}

int getHeight(node *curr){
	if(curr == NULL){
		return 0;
	}
	
	return curr->height;
}

int getBFactor(node *curr){
	if(curr == NULL)
		return 0;
	return getHeight(curr->left) - getHeight(curr->right);
}

node *leftRotate(node *a){
	node *b = a->right;
	node *c = b->left;
	
	b->left = a;
	a->right = c;
	
	a->height = max(getHeight(a->left), getHeight(a->right)) + 1;
	b->height = max(getHeight(b->left), getHeight(b->right)) + 1;
	
	return b;
}

node *rightRotate(node *a){
	node *b = a->left;
	node *c = b->right;
	
	b->right = a;
	a->left = c;
	
	a->height = max(getHeight(a->left), getHeight(a->right)) + 1;
	b->height = max(getHeight(b->left), getHeight(b->right)) + 1;
	
	return b;
}


node *findSuccessor(node *curr){
	while(curr->right != NULL) curr = curr->right;
	return curr;
}

// Insert
node *insert(node *curr, char title[], char type[], int stock){
	if(curr == NULL){
		node *newNode = (node*)malloc(sizeof(node));
		strcpy(newNode->title, title);
		strcpy(newNode->type, type); 
		newNode->stock = stock;
		newNode->height = 1;
		newNode->left = NULL;
		newNode->right = NULL;
//		printf("%s has been created\n", newNode->title);
		return newNode;
	} else if(strcmp(curr->title, title) < 0){
		curr->right = insert(curr->right, title, type, stock);
	} else if(strcmp(curr->title, title) > 0){
		curr->left = insert(curr->left, title, type, stock);
	} else {
		return curr;	
	}
	
	curr->height = max(getHeight(curr->left), getHeight(curr->right)) + 1;
	int bFactor = getBFactor(curr);												// bFactor = Balance Factor
	
	if(bFactor < -1 && getBFactor(curr->right) <= 0){
		return leftRotate(curr);
		
	} else if(bFactor < -1 && getBFactor(curr->right) > 0){
		curr->right = rightRotate(curr->right);
		return leftRotate(curr);
		
	} else if(bFactor > 1 && getBFactor(curr->left) >= 0){
		return rightRotate(curr);
		
	} else if(bFactor > 1 && getBFactor(curr->left) < 0){
		curr->left = leftRotate(curr->left);
		return rightRotate(curr);
	}
	
	return curr;
}

node *deleteAVL(node *curr, char title[]){
	node *temp = curr;
	
	if(curr == NULL){
		printf("%s is not found\n", title);
	}
	else if(strcmp(curr->title, title) > 0)
		curr->left = deleteAVL(curr->left, title);
	else if(strcmp(curr->title, title) < 0)
		curr->right = deleteAVL(curr->right, title);
	else{
		if(curr->left == NULL && curr->right == NULL){	// Cuma ada rootny
			free(curr);
			curr = NULL;
			return curr;
		}else if(curr->left == NULL){					// Cuma ada anak kanan
			curr = curr->right;
			free(temp);
		}else if(curr->right == NULL){ 					// Cuma ada anak kiri
			curr = curr->left;
			free(temp);
		}else{											// Anak lengkap
			temp = findSuccessor(curr->left);
//			curr->title = temp->title;
			strcpy(curr->title, temp->title);
			strcpy(curr->type, temp->type);
			curr->stock = temp->stock;
			curr->left = deleteAVL(curr->left, temp->title);
		}
	}
	
	curr->height = max(getHeight(curr->left), getHeight(curr->right)) + 1;
	int bFactor = getBFactor(curr);												// bFactor = Balance Factor
	
	if(bFactor < -1 && getBFactor(curr->right) <= 0){
		return leftRotate(curr);
	} else if(bFactor < -1 && getBFactor(curr->right) > 0){
		curr->right = rightRotate(curr->right);
		return leftRotate(curr);
	} else if(bFactor > 1 && getBFactor(curr->left) <= 0){
		return rightRotate(curr);
	} else if(bFactor > 1 && getBFactor(curr->left) > 0){
		curr->left = leftRotate(curr->left);
		return rightRotate(curr);
	}
	
	return curr;
}

//====================================TAMPILAN nya=================================================

node *insertGame(node *root){
	// Nganuin game title
	char gameTitle[26] = {};
	do {
		printf("Input game title[5-25][unique]: ");
		getchar();
		scanf("%[^\n]", gameTitle); 
	} while (strlen(gameTitle) < 5 || 
			strlen(gameTitle) > 25);
	
	// Nganuin game type
	char gameType[10] = {};
	do {
		printf("Input game type[Action|RPG|Adventure|Card Game]: ");
		getchar();
		scanf("%[^\n]", gameType);
	} while(strcmp(gameType, "Action") != 0 &&
		strcmp(gameType, "RPG") != 0 &&
		strcmp(gameType, "Adventure") != 0 &&
		strcmp(gameType, "Card Game") != 0);
	
	// Nganuin game stock
	int gameStock = 0;
	do {
		printf("Input game stock[>=1]: ");
		scanf("%d", &gameStock);
		printf("\n");
	} while (gameStock < 1);
	
//	printf("Insert: %s, %s, %d\n", gameTitle, gameType, gameStock);
	root = insert(root, gameTitle, gameType, gameStock);
	printf("Insert success !\n");
	
	getchar();
	char anything = NULL;
	scanf("%c", &anything);
	system("cls");
	return root;
}

int cekDigit(int a, int digit){
	if((a % 10) == (a % 100)){
		return digit;
	}	
	
	return cekDigit((a-(a%10))%10, digit+1);
}

void print(node *curr){
	if(curr != NULL){
		print(curr->left);
		printf("| %s", curr->title);
		for(int i=0; i<(26 - strlen(curr->title)); i++) printf(" ");
		
		printf("| %s", curr->type);
		for(int i=0; i<(13 - strlen(curr->type)); i++) printf(" ");
		
		printf("| %d", curr->stock);
		int digit = cekDigit(curr->stock, 1);
		for(int i=0; i<11-digit; i++) printf(" ");
		printf("|\n");
		printf("---------------------------------------------------------\n");
		print(curr->right);
	}
}

node *viewGame(node *curr){
	if(curr == NULL){
		printf("Warehouse is empty !\n");
		getchar();
		printf("Press enter to continue...");
		char any;		scanf("%c", &any);
		system("cls");
		return curr;
	}
	printf("---------------------------------------------------------\n");
	printf("| Game Title                | Game Genre   | Game Stock |\n");
	printf("---------------------------------------------------------\n");
//	printf("| Game Title\t\t\t\t| Game Genre   | Game Stock |\n");

	print(curr);
	printf("\n");
	
	getchar();
	printf("Press enter to continue...\n");
	char any;		
	scanf("%c", &any);
	system("cls");
	return curr;
}

node *updateStock(node *curr, char title[]){
	
	if(curr == NULL){
		printf("Data not found !\n\n");
		getchar();
		printf("Press any key... ");
	
		char anything = NULL;
		scanf("%c", &anything);
		system("cls");
		return curr;
	} else if(strcmp(title, curr->title) < 0){
		curr->left = updateStock(curr->left, title);
	} else if(strcmp(title, curr->title) > 0){
		curr->right = updateStock(curr->right, title);
	} else{
		printf("Current stock: %d\n", curr->stock);
		
		char updateType[7] = {};
		
		do {
			printf("update type[add|remove][case insensitive]: ");
			scanf("%s", updateType);
		} while (strcmp(updateType, "remove") != 0 && 
				strcmp(updateType, "add") != 0);
		
		int num = 0;
		if(strcmp(updateType, "add") == 0){
			do{
				printf("Input stock to add[>= 1]: ");
				scanf("%d", &num);
			} while (num < 0);
			
			curr->stock += num;
		} else if(strcmp(updateType, "remove") == 0){
			do {
				printf("Input stock to remove[>= 1]: ");
				scanf("%d", &num);
			} while (num < 0 && num > curr->stock);
			
			curr->stock -= num;
			if(curr->stock == 0) curr = deleteAVL(curr, curr->title);
		}
		
		printf("Data updated successfully !\n\n");
		getchar();
		printf("Press any key...");
		
		char anything = NULL;
		scanf("%c", &anything);
		system("cls");
	}
	return curr;
}

int main(){
	node *root = NULL;
	int notExit = 1;
	
	while (notExit){
		
		int choice = 0;
		printf("Bluejack GShop\n");
		printf("==============\n");
		printf("1. Insert Game\n");
		printf("2. View Game\n");
		printf("3. Update Stock\n");
		printf("4. Exit\n>> ");
		scanf("%d", &choice);
		
		switch(choice){
			case 1:
				system("cls");
				root = insertGame(root);
				break;
			case 2:
				system("cls");
				root = viewGame(root);				
				break;
			case 3: {
				system("cls");
				char gameTitle[26] = {};
				printf("Input game title: ");
				getchar();
				scanf("%[^\n]", gameTitle);
				root = updateStock(root, gameTitle);
				break;
			}
			case 4:
				system("cls");
				return 0;
				break;
			default:
				system("cls");
		}
	}
	
	return 0;	
}
