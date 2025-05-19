import { FlatList, Image, KeyboardAvoidingView, Linking, Modal, Platform, Pressable, ScrollView, Share, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import Typography from '../Typography'
import { AppString } from '../../utils/AppString'
import { moderateScale, moderateVerticalScale } from 'react-native-size-matters'
import { colorConstant, Fonts } from '../../utils/AppStyles'
import { BOTTOM_BUTTON_SPACE, deviceHeight, deviceWidth, scaleToDeviceWidth } from '../../responsive/responsive'
import Animated, { SlideInDown, SlideInLeft, SlideInUp, SlideOutDown } from 'react-native-reanimated'
import CustomCheckbox from '../CustomRadio/CustomCheckbox'
import CustomButton from '../CustomButton/CustomButton'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { MainStackParamsList } from '../../navigation/Mainstack/MainStackParamsList'
import { ImageConstants } from '../../assets/images'
import { DUMMY_USER_DATA, SHARE_SOCIAL_MEDIA, USER_PROFILE_DATA } from '../../utils/CONSTANT_DATA'
import CustomSearch from '../CustomSearch/CustomSearch'
import CustomTitleInput from '../CustomInputs/CustomTitleInput'
import { KeyboardAwareScrollView } from '@codler/react-native-keyboard-aware-scroll-view'
import { useQuery } from '@tanstack/react-query'
import { getChatList } from '../../apis/Messages/message'
import { IChatList } from '../../apis/Messages/message.model'
import useCurrentUserID from '../../Hooks/useCurrentUserID'
import CustomFastImage from '../CustomFastImage'
import { DeepClone, makeThumbnailOfVideo, ShareLinkOutside } from '../../utils/helper'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { SocketContext } from '../../utils/SocketContext'
import appsFlyer, { GenerateInviteLinkParams } from 'react-native-appsflyer'
import { IPostCard } from '../../apis/AddPost/addpost.model'
import Clipboard from '@react-native-clipboard/clipboard'
import { showToast, TOAST_TYPE } from '../../utils/Toast'
import FastImage from 'react-native-fast-image'
import CustomProfileFastImage from '../CustomProfileFastImage'
interface IUserData {
    _id: string
    userName?: string;
    profileImage?: string;
    chatID: string,
    description: string

}
type ShareModalModal = {
    openModal: boolean,
    closeModal: React.Dispatch<React.SetStateAction<boolean>>,
    postID: string,
    postDeatils: Partial<IPostCard>
    postLink?: string
}
type GuidelinesModalNav = NativeStackNavigationProp<MainStackParamsList>
const ShareModal = ({
    openModal,
    closeModal,
    postID,
    postDeatils,
    postLink
}: ShareModalModal) => {
    const navigation = useNavigation<GuidelinesModalNav>()
    const [showSeeAll, setShowSeeAll] = useState(true);
    const [message, setMessage] = useState<string>("");
    const [selectedUser, setSelectedUser] = useState<Array<IUserData> | []>([]);
    const currentUserID = useCurrentUserID();
    const { socket } = useContext(SocketContext);

    useEffect(() => {
        return () => {
            socket?.off('joinRoom');
            socket?.off('joinRoom-success');
        }
    }, [])
    const {
        data: ChatList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['FetchChaxInBox'],
        queryFn: getChatList,
        select(data) {
            if (data?.success) {
                return data?.data?.chatRooms;
            }
        },
    });

    const UserData: IUserData[] = useMemo(() => {
        let result = ChatList?.length > 0 ? ChatList?.map((item: IChatList) => {
            const userprofile =
                item?.participants?.[0]?.person == currentUserID
                    ? item?.participants?.[1]?.personDetail
                    : item?.participants?.[0]?.personDetail;
            const groupProfile = {
                groupName: item?.groupName,
                groupDescription: item?.groupDescription,
                groupImage: item?.groupImage,
            };
            return {
                _id: item?._id,
                userName: item?.type == 'oneToOne' ? (userprofile?.name ?? userprofile?.businessName) : groupProfile?.groupName,
                profileImage: item?.type == 'oneToOne' ? userprofile?.profileImage : groupProfile?.groupImage,
                chatID: item?.type == 'oneToOne' ? item?.participantsKey : item?._id,
                description: item?.type == 'group' ? groupProfile?.groupDescription : userprofile?.shortBio
            }
        }) : [];
        return result
    }, [ChatList]);

    const onSelectUser = useCallback((selectedUserIndex: number) => {
        const selectedUser = UserData?.[selectedUserIndex];
        if (!selectedUser) return;
        setSelectedUser((prevSelected: IUserData[]) => {
            const isAlreadySelected = prevSelected.some(user => user._id === selectedUser._id);
            if (isAlreadySelected) {
                return prevSelected.filter(user => user._id !== selectedUser._id);
            } else {
                return [...prevSelected, selectedUser];
            }
        });
    }, [UserData]);
    const _renderUserCard = useCallback(({ item, index }: { item: IUserData, index: number }) => {
        return (
            <UserCard
                cardData={item}
                index={index}
                onSelectUser={onSelectUser}
                selectedUser={selectedUser}
            />
        )
    }, [UserData, selectedUser]);

    const _renderHorizontalUserCard = useCallback(({ item, index }: { item: IUserData, index: number }) => {
        return (
            <HorizontalUserCard
                cardData={item}
                index={index}
                onSelectUser={onSelectUser}
                selectedUser={selectedUser}
            />
        )
    }, [UserData, selectedUser]);

    const _horizontalKeyExtractor = useCallback((item: IUserData, index: number) => item?._id, []);
    const closeModalAction = useCallback(() => { closeModal(prev => !prev) }, []);

    const ToggleShowAll = useCallback(() => { setShowSeeAll(prev => !prev) }, [showSeeAll]);

    const OnSharePost = useCallback(() => {
        selectedUser?.forEach((user: IUserData, index: number) => {
            socket?.emit('joinRoom', { roomId: user?.chatID });
        });
        selectedUser?.forEach((user: IUserData, index: number) => {
            socket?.emit('send-msg', {
                roomId: user?.chatID,
                messageType: 'post',
                textMessage: message || '',
                postId: postID,
            });
        });
        closeModalAction();
        setSelectedUser([]);
        setMessage('');
    }, [selectedUser, message, postID]);

    const OnShareClick = async (index: number) => {
        if (!postLink) {
            closeModal(prev => !prev);
            showToast(TOAST_TYPE.Error, "Post link not found");
            return;
        }
        try {
            switch (index) {
                case 0: {
                    Clipboard.setString(postLink);
                    showToast(TOAST_TYPE.Info, "Link Copied!");
                    break;
                }
                case 1: {
                    ShareLinkOutside(postLink);
                    break;
                }
                case 2: {
                    const url = `sms:?body=${encodeURIComponent(postLink)}`;
                    await Linking.openURL(url);
                    console.log("SMS app opened successfully");
                    break;
                }
                case 3: {
                    const url = `whatsapp://send?text=${encodeURIComponent(postLink)}`;
                    await Linking.openURL(url);
                    console.log("WhatsApp opened successfully");
                    break;
                }
                case 4: {
                    const url = `instagram://share?text=${encodeURIComponent(postLink)}`;
                    const supported = await Linking.canOpenURL(url);
                    if (supported) {
                        await Linking.openURL(url);
                    } else {
                        console.log("Instagram is not installed on the device.");
                    }
                    break;
                }
                default:
                    console.warn("Unhandled share index:", index);
            }
        } catch (error) {
            console.error("Error during share action:", error);
        } finally {
            closeModal(prev => !prev);
        }
    };

    return (
        <Modal
            animationType='fade'
            transparent={true}
            visible={openModal}
            onRequestClose={closeModalAction}>
            <KeyboardAvoidingView keyboardVerticalOffset={10} style={{ flex: 1 }} behavior={Platform.OS == 'ios' ? 'padding' : undefined}>
                <View style={styles.centeredView}>
                    <Pressable
                        onPress={closeModalAction}
                        style={{
                            ...StyleSheet.absoluteFillObject,
                            zIndex: -1
                        }}></Pressable>
                    <Animated.View entering={SlideInDown.duration(1000)} style={styles.modalView}>
                        <Image
                            resizeMode='contain'
                            style={styles.img}
                            source={ImageConstants.modelImg}
                        />

                        {
                            !showSeeAll
                                ?
                                <>
                                    <View style={styles.row1}>
                                        <TouchableOpacity activeOpacity={0.8} onPress={() => closeModal(prev => !prev)}>
                                            <Image
                                                resizeMode='contain'
                                                style={styles.cross}
                                                source={ImageConstants.cross}
                                            />
                                        </TouchableOpacity>
                                        <CustomButton
                                            title='Send'
                                            isLoading={false}
                                            customStyle={styles.btn}
                                            OnButtonPress={OnSharePost}
                                        />
                                    </View>
                                    <CustomSearch
                                        customStyle={{
                                            marginTop: moderateVerticalScale(15)
                                        }}
                                    />
                                    <Typography
                                        content='Suggested'
                                        fontSize={moderateScale(13)}
                                        fontFamily={Fonts.ManropeSemi600}
                                        color={colorConstant.black}
                                        style={{
                                            marginTop: moderateVerticalScale(15)
                                        }}
                                    />
                                    <FlatList
                                        bounces={false}
                                        data={UserData}
                                        renderItem={_renderUserCard}
                                        contentContainerStyle={styles.flatcontainer}
                                        style={styles.flatstyle}
                                        showsVerticalScrollIndicator={false}
                                    />
                                </>
                                :
                                <>
                                    {
                                        UserData?.length > 0 && (
                                            <>
                                                <View style={styles.row}>
                                                    <Typography
                                                        content={AppString.Directmessage}
                                                        fontSize={moderateScale(14)}
                                                        fontFamily={Fonts.ManropeSemi600}
                                                        color={colorConstant.black}
                                                    />
                                                    <Typography
                                                        content={AppString.SeeAll}
                                                        fontSize={moderateScale(11)}
                                                        fontFamily={Fonts.ManropeSemi600}
                                                        color={colorConstant.primaryBlue}
                                                        onTextPress={ToggleShowAll}
                                                    />
                                                </View>
                                              
                                                {
                                                    selectedUser?.length < 1
                                                        ?
                                                        <>
                                                            <Typography
                                                                content={AppString.Shareto}
                                                                fontSize={moderateScale(14)}
                                                                fontFamily={Fonts.ManropeSemi600}
                                                                color={colorConstant.black}
                                                                style={{
                                                                    marginTop: moderateVerticalScale(10)
                                                                }}
                                                            />

                                                        </>
                                                        :
                                                        <>
                                                            <CustomTitleInput
                                                                placeholderText='Add a message'
                                                                value={message}
                                                                onChangeText={(text) => setMessage(text)}
                                                                customStyle={{
                                                                    marginTop: 20,
                                                                }}
                                                                inputStyle={{
                                                                    borderWidth: 1.5,
                                                                    backgroundColor: colorConstant.borderColor
                                                                }}
                                                            />
                                                            <CustomButton
                                                                title='Send'
                                                                isLoading={false}
                                                                OnButtonPress={OnSharePost}
                                                            />
                                                        </>


                                                }

                                            </>
                                        )
                                    }
                                </>

                        }

                        {
                            selectedUser?.length == 0 && showSeeAll && (
                                <Animated.View >
                                    <ScrollView
                                        horizontal
                                        bounces={false}
                                        style={styles.profileView}
                                        showsHorizontalScrollIndicator={false}
                                        contentContainerStyle={styles.container}
                                    >
                                        {
                                            SHARE_SOCIAL_MEDIA.map((item, index) => {
                                                return (
                                                    <Pressable
                                                        onPress={() => OnShareClick(index)}
                                                        key={`socialOp-${index}`}
                                                        style={[styles.profileTouch, {
                                                            backgroundColor: colorConstant.borderColor,
                                                            width: 54,
                                                            height: 54,
                                                            borderRadius: moderateScale(35),
                                                            justifyContent: "center",
                                                            alignItems: "center"
                                                        }]}
                                                    >
                                                        <Image
                                                            resizeMode='contain'
                                                            style={styles.icon}
                                                            source={item.image}
                                                        />
                                                    </Pressable>
                                                )
                                            })
                                        }
                                    </ScrollView>
                                </Animated.View>
                            )

                        }
                    </Animated.View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
}

export default ShareModal




const UserCard = ({ cardData, index, onSelectUser, selectedUser }: { cardData: IUserData, index: number, onSelectUser: (data: number) => void, selectedUser: Array<IUserData> | [] }) => {

    const isSelected = useMemo(() => {
        return selectedUser?.some(userData => userData?._id === cardData?._id)
    }, [selectedUser]);

    const OnUserClick = useCallback(() => {
        onSelectUser(index);
    }, [onSelectUser]);

    console.log("selectedUser", selectedUser);

    return (
        <View style={styles.cardView}>
            <CustomProfileFastImage
                imageMode='cover'
                imageStyle={styles.profile2}
                uri={cardData?.profileImage ?? ""}
            />
            <View style={{ width: moderateScale(deviceWidth * 0.63), rowGap: moderateVerticalScale(4) }}>
                <Typography
                    content={cardData?.userName}
                    fontSize={moderateScale(14)}
                    fontFamily={Fonts.ManropeSemi600}
                    color={colorConstant.black}
                />
                <Typography
                    content={cardData?.description}
                    fontSize={moderateScale(12)}
                    fontFamily={Fonts.ManropeMedium500}
                    color={colorConstant.placeholder}
                />
            </View>
            <CustomCheckbox
                value={isSelected}
                OnSelected={OnUserClick}
                customStyle={{
                    marginLeft: scaleToDeviceWidth(-8),

                }}
                customOutter={{
                    backgroundColor: isSelected ? colorConstant.primaryBlue : colorConstant.white,
                    borderColor: isSelected ? colorConstant.primaryBlue : colorConstant.placeholder + "40"
                }}
                customImage={{
                    tintColor: isSelected ? colorConstant.white : "transparent"
                }}
            />
        </View>
    )
}

const HorizontalUserCard = ({ cardData, index, onSelectUser, selectedUser }: { cardData: IUserData, index: number, onSelectUser: (data: number) => void, selectedUser: Array<IUserData> | [] }) => {

    const OnUserClick = useCallback(() => {
        onSelectUser(index);
    }, [onSelectUser]);


    const selectedUserShow = useMemo(() => {
        return selectedUser.some(userData => userData?._id === cardData?._id);
    }, [selectedUser, cardData?._id]);
    return (
        <Pressable
            onPress={OnUserClick}
            style={styles.profileTouch}
        >
            <View>
                <CustomFastImage
                    imageMode='cover'
                    imageStyle={styles.profile}
                    uri={cardData?.profileImage ?? ""}
                />
                {
                    selectedUserShow && (
                        <View style={styles.checkView}>
                            <AntDesign name='check' size={10} color={colorConstant.white} />
                        </View>
                    )
                }
            </View>

            <Typography
                numberOfLines={2}
                content={cardData?.userName}
                fontSize={moderateScale(11)}
                fontFamily={Fonts.ManropeMedium500}
                color={colorConstant.black}
                style={{
                    textAlign: "center",
                    marginTop: moderateVerticalScale(3)
                }}
            />
        </Pressable>
    )
}
const styles = StyleSheet.create({
    checkView: {
        width: 20,
        height: null,
        aspectRatio: 1,
        borderRadius: 10,
        backgroundColor: colorConstant.primaryBlue,
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        bottom: moderateVerticalScale(0),
        right: scaleToDeviceWidth(0)
    },
    centeredView: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: "rgba(0,0,0,0.4)",
    },
    flatstyle: {
        marginTop: moderateVerticalScale(15),
    },
    flatcontainer: {
        rowGap: moderateVerticalScale(15),
        paddingBottom: moderateVerticalScale(20)
    },
    modalView: {
        width: deviceWidth,
        backgroundColor: colorConstant.white,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        paddingHorizontal: "5%",
        maxHeight: deviceHeight * 0.80,
        paddingBottom: moderateVerticalScale(BOTTOM_BUTTON_SPACE)
    },
    img: {
        width: deviceWidth,
        height: null,
        aspectRatio: 1 / 0.2,
        position: "absolute",
        top: moderateVerticalScale(-25),
        zIndex: -1
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: moderateVerticalScale(10)
    },
    profile: {
        width: moderateScale(54),
        height: moderateScale(54),
        borderRadius: moderateScale(50),
    },
    profile2: {
        width: moderateScale(46),
        height: moderateScale(46),
        borderRadius: moderateScale(50),
    },
    icon: {
        width: moderateScale(26),
        height: moderateScale(26),
    },
    profileView: {
        marginTop: moderateVerticalScale(15)
    },
    container: {
        columnGap: moderateScale(8)
    },
    profileTouch: {
        alignItems: "center",
        width: deviceWidth * 0.20,
    },
    cross: {
        width: scaleToDeviceWidth(20),
        height: scaleToDeviceWidth(20),
    },
    btn: {
        width: moderateScale(80),
        height: moderateVerticalScale(35),
        marginTop: -1
    },
    row1: {
        flexDirection: "row",
        alignItems: "center",
        width: moderateScale(deviceWidth * 0.85),
        justifyContent: 'space-between'
    },
    cardView: {
        width: deviceWidth * 0.90,
        alignSelf: "center",
        flexDirection: "row",
        columnGap: moderateScale(10),
        alignItems: "center",
        paddingRight: scaleToDeviceWidth(5)
    }
})