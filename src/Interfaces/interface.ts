export type intialRouteTypeEnum = "Onboarding" | "Login" | "DrawerNavigation"
export interface UserStatusType {
    intialRoute: intialRouteTypeEnum
}

export type GenderEnum = 'male' | 'female' | 'others'
export type RelationShipStatusEnum = 'married' | 'unmarried'
export type OccupationEnum = 'job' | 'business'



export interface UserLoginParamsType {
    phone: string,
    name:string,
    type:string,
    email:string,
    location:string
}
export interface userLoginResponseType {
    success: string,
    token : string
}

export interface UserVerifyOtp {
    phone: String,
}
export interface UserCreate {
    name: String,
   
}